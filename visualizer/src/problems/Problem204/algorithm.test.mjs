import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: trial division by every d with d * d <= k, counting primes strictly below n.
function oracle(n) {
  let count = 0
  for (let k = 2; k < n; k++) {
    let prime = true
    for (let d = 2; d * d <= k; d++) {
      if (k % d === 0) { prime = false; break }
    }
    if (prime) count++
  }
  return count
}

const sample = [0, 1, 2, 3, 4, 5, 10, 11, 30, 73, 100, 121, 199, 200]

test('sieve result matches the trial-division oracle for every sampled n', () => {
  for (const n of sample) {
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('every n from 0 to 120 matches the oracle', () => {
  for (let n = 0; n <= 120; n++) assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
})

test('input parsing accepts whole numbers and rejects invalid input', () => {
  assert.equal(parseInput(' 73 '), 73)
  assert.throws(() => parseInput('-1'), /whole number/)
  assert.throws(() => parseInput('2.5'), /whole number/)
  assert.throws(() => parseInput('201'), /up to 200/)
  assert.throws(() => parseInput('5000001'), /at most 5,000,000/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of sample) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.count, run.result)
    // A composite never returns to prime in a later frame.
    run.frames.forEach((frame, index) => {
      if (index === 0) return
      frame.states.forEach((state, k) => {
        if (state === 'composite') assert.equal(run.frames[run.frames.length - 1].states[k], 'composite', `n=${n} k=${k}`)
      })
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(73).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const script = `${python}\nimport json, sys\nprint(json.dumps([count_primes(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(sample)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  sample.forEach((n, index) => assert.equal(results[index], oracle(n), `n=${n}`))
})
