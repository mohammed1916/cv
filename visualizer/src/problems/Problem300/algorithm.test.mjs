import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every subset of positions and keep the longest strictly increasing one.
function oracle(nums) {
  let best = 0
  const n = nums.length
  for (let mask = 0; mask < 1 << n; mask += 1) {
    let last = null
    let ok = true
    let count = 0
    for (let k = 0; k < n && ok; k += 1) {
      if (!(mask & (1 << k))) continue
      if (last !== null && nums[k] <= last) ok = false
      last = nums[k]
      count += 1
    }
    if (ok) best = Math.max(best, count)
  }
  return best
}

// Deterministic pseudo-random arrays, so failures reproduce.
function sample(seed, length) {
  let state = seed >>> 0
  return Array.from({ length }, () => {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0
    return ((state >>> 8) % 21) - 10
  })
}

test('matches the subset oracle on exhaustive small and seeded arrays', () => {
  const cases = [[], [19], [4, 4, 4, 4], [-8, -3, 2, 7, 12], [15, 12, 9, 6, 3]]
  for (let seed = 1; seed <= 60; seed += 1) cases.push(sample(seed, 1 + (seed % 10)))
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of cases.filter(list => list.length > 0)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('rejects inputs outside the official constraints and the visual cap', () => {
  assert.throws(() => parseInput('{"nums":[1]}'), /must be an array/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[10001]'), /-10\^4 to 10\^4/)
  assert.throws(() => parseInput('[]'), /1 <= nums.length/)
  assert.throws(() => parseInput(JSON.stringify(Array(13).fill(1))), /Visual limit/)
})

test('frames name known phases, existing pseudocode lines, and a final result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[], [19], [10, 9, 2, 5, 3, 7, 101, 18]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([3, 1, 2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[], [19], [4, 4, 4, 4], [8, 3, 11, 5, 9, 2, 6, 12, 7, 14], sample(7, 9)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([length_of_lis(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
