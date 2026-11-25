import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every subsequence (small inputs only) and keep the longest whose
// consecutive differences are non-zero and alternate in sign.
function oracle(nums) {
  const n = nums.length
  let best = 0
  for (let mask = 1; mask < 1 << n; mask++) {
    const picked = []
    for (let i = 0; i < n; i++) if (mask & (1 << i)) picked.push(nums[i])
    let ok = true
    for (let k = 1; k < picked.length && ok; k++) {
      const d = picked[k] - picked[k - 1]
      if (d === 0) ok = false
      if (k >= 2) {
        const prev = picked[k - 1] - picked[k - 2]
        if (Math.sign(prev) === Math.sign(d)) ok = false
      }
    }
    if (ok) best = Math.max(best, picked.length)
  }
  return best
}

test('recurrence matches the brute-force subsequence oracle on small arrays', () => {
  const cases = [[], [5], [1, 2], [2, 2], [1, 7, 4, 9, 2, 5], [6, 6, 6, 6], [8, 3, 11, 11, 5, 14, 2, 9, 6, 13], [2, 5, 8, 11], [3, 3, 1, 1, 2, 2, 0]]
  for (let seed = 1; seed <= 300; seed++) {
    const length = 1 + (seed % 9)
    cases.push(Array.from({ length }, (_, i) => (seed * 37 + i * 91) % 6))
  }
  for (const nums of cases) {
    if (nums.length === 0) continue
    assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
  }
})

test('parseInput accepts bracket and plain lists and rejects invalid values', () => {
  assert.deepEqual(parseInput('[1, 7, 4]'), [1, 7, 4])
  assert.deepEqual(parseInput('17'), [17])
  assert.throws(() => parseInput(''), /at least one/)
  assert.throws(() => parseInput('1,1001'), /between 0 and 1000/)
  assert.throws(() => parseInput('1,-2'), /whole number/)
  assert.throws(() => parseInput(Array.from({ length: 1001 }, () => 1).join(',')), /at most 1000/)
})

test('frames name known phases and existing pseudocode lines; selected lists only grow', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[17], [2, 5, 8, 11], [1, 7, 4, 9, 2, 5], [6, 6, 6, 6]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.selected.length >= previous)
      previous = frame.selected.length
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 7, 4, 9, 2, 5]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [[17], [2, 5, 8, 11], [6, 6, 6, 6], [1, 7, 4, 9, 2, 5], [8, 3, 11, 11, 5, 14, 2, 9, 6, 13], [3, 3, 1, 1, 2, 2, 0]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([wiggle_max_length(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, index) => assert.equal(results[index], oracle(nums), JSON.stringify(nums)))
})
