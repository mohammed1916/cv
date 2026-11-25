import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: test every pair of indices directly.
function oracle(nums, k, t) {
  if (t < 0) return false
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length && j - i <= k; j++) {
      if (Math.abs(nums[i] - nums[j]) <= t) return true
    }
  }
  return false
}

const CASES = [
  [[4, 12, 7, 19, 9, 24, 15], 3, 2],
  [[8, 3, 12, 8], 3, 0],
  [[2, 9, 16, 23], 2, 3],
  [[5, 5], 0, 0],
  [[1, 2, 3, 1], 3, 0],
  [[1, 5, 9, 1, 5, 9], 2, 3],
  [[1, 2, 3, 1], 2, 0],
  [[10, 20, 30], 5, -1],
  [[-7, -3, 4], 2, 7],
  [[0, 1000000000], 1, 1000000000],
]

test('solver trace result matches the pairwise oracle on representative inputs', () => {
  for (const [nums, k, t] of CASES) {
    const run = buildTrace({ nums, k, t })
    assert.equal(run.result, oracle(nums, k, t), `nums=${nums} k=${k} t=${t}`)
  }
})

test('exhaustive small check against the oracle', () => {
  for (let k = 0; k <= 3; k++) for (let t = 0; t <= 2; t++) {
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) {
      const nums = [a, b, c]
      assert.equal(buildTrace({ nums, k, t }).result, oracle(nums, k, t), `nums=${nums} k=${k} t=${t}`)
    }
  }
})

test('rejects malformed input and values outside the bounds', () => {
  assert.throws(() => parseInput('[1,2] k=1'), /t=/)
  assert.throws(() => parseInput('[] k=1 t=0'), /at least one/)
  assert.throws(() => parseInput('[1.5] k=1 t=0'), /integer/)
  assert.throws(() => parseInput('[1] k=1 t=2000000000'), /10\^9/)
})

test('frames name known phases and existing pseudocode lines, with complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [nums, k, t] of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ nums, k, t }))
    assert.equal(run.frames.at(-1).phase, run.result ? 'match' : 'done')
    run.frames.forEach(frame => {
      assert.ok(frame.window.every(index => Number.isInteger(index) && index >= 0 && index < nums.length))
      assert.ok(frame.window.length <= Math.max(k, 0) + 1)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [1, 2, 3, 1], k: 3, t: 0 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([contains_nearby_almost_duplicate(n,k,t) for n,k,t in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach(([nums, k, t], index) => assert.equal(results[index], oracle(nums, k, t), `nums=${nums} k=${k} t=${t}`))
})
