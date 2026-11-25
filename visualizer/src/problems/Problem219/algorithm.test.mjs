import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every pair of indices directly.
function oracle(nums, k) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length && j - i <= k; j++) {
      if (nums[i] === nums[j]) return true
    }
  }
  return false
}

const CASES = [
  [[1, 2, 3, 1], 3],
  [[1, 0, 1, 1], 1],
  [[1, 2, 3, 1, 2, 3], 2],
  [[8, 3, 12, 5, 8, 7, 3, 9], 4],
  [[4, 7, 10, 13, 4], 3],
  [[6, 6], 0],
  [[9, 2, 2, 7], 1],
  [[-1, -1], 1],
  [[7], 5],
  [[1, 2, 3, 4, 5, 1], 4],
  [[1, 2, 3, 4, 5, 1], 5],
]

test('solver trace result matches the pairwise oracle on representative inputs', () => {
  for (const [nums, k] of CASES) {
    const run = buildTrace(parseInput(`[${nums.join(',')}] k=${k}`))
    assert.equal(run.result, oracle(nums, k), `nums=${nums} k=${k}`)
  }
})

test('exhaustive small check against the oracle', () => {
  for (let k = 0; k <= 3; k++) {
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) for (let d = 0; d < 3; d++) {
      const nums = [a, b, c, d]
      const run = buildTrace({ nums, k })
      assert.equal(run.result, oracle(nums, k), `nums=${nums} k=${k}`)
    }
  }
})

test('rejects malformed input and values outside the official bounds', () => {
  assert.throws(() => parseInput('[1,2]'), /k=/)
  assert.throws(() => parseInput('[] k=1'), /at least one/)
  assert.throws(() => parseInput('[1.5] k=1'), /integer/)
  assert.throws(() => parseInput('[2000000000] k=1'), /-10\^9/)
})

test('frames name known phases and existing pseudocode lines, with complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [nums, k] of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ nums, k }))
    assert.equal(run.frames.at(-1).phase, run.result ? 'match' : 'done')
    run.frames.forEach(frame => {
      assert.ok(frame.window.every(index => index >= 0 && index < nums.length && Number.isInteger(index)))
      assert.ok(frame.window.length <= k + 1, 'window never holds more than k + 1 indices during a step')
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [1, 2, 3, 1], k: 3 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([contains_nearby_duplicate(n,k) for n,k in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach(([nums, k], index) => assert.equal(results[index], oracle(nums, k), `nums=${nums} k=${k}`))
})
