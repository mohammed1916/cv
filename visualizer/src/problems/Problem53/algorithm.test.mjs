import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every contiguous segment (O(n^2) prefix sums), no Kadane logic.
function oracle(nums) {
  const prefix = [0]
  for (const value of nums) prefix.push(prefix.at(-1) + value)
  let best = -Infinity
  for (let start = 0; start < nums.length; start++) {
    for (let end = start + 1; end <= nums.length; end++) best = Math.max(best, prefix[end] - prefix[start])
  }
  return best
}

// Deterministic pseudo-random arrays, so failures reproduce exactly.
function randomArray(seed, length) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state }
  return Array.from({ length }, () => (next() % 21) - 10)
}

test('the best sum matches the all-segments oracle on the authored presets', () => {
  const presets = [
    [4, -9, 7, -2, 6, -11, 8, 3, -2, 5, -7],
    [-8, -3, -11, -5],
    [3, 7, 2, 9, 4],
    [0, -4, 0, -2, 0],
    [-17],
  ]
  for (const nums of presets) {
    assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
  }
})

test('random arrays match the oracle', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const nums = randomArray(seed, 1 + (seed % 14))
    assert.equal(buildTrace(nums).result, oracle(nums), `seed=${seed} nums=${JSON.stringify(nums)}`)
  }
})

test('the all-negative answer is the largest element, not zero', () => {
  assert.equal(buildTrace([-8, -3, -11, -5]).result, -3)
})

test('the final best range is a real segment whose sum equals the result', () => {
  for (let seed = 1; seed <= 50; seed++) {
    const nums = randomArray(seed, 2 + (seed % 10))
    const run = buildTrace(nums)
    const last = run.frames.at(-1)
    const [start, end] = last.bestRange
    const sum = nums.slice(start, end + 1).reduce((total, value) => total + value, 0)
    assert.equal(sum, run.result, `seed=${seed}`)
  }
})

test('rejects input outside the official constraints and beyond the visual limit', () => {
  assert.throws(() => parseInput('[]'), /at least one/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[10001]'), /-10000 to 10000/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput(JSON.stringify(Array(31).fill(1))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[5], [-2, 1, -3, 4], [-8, -3, -11, -5]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.best, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, -2, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[-2, 1, -3, 4, -1, 2, 1, -5, 4], [-1], [0, -4, 0, -2, 0], ...Array.from({ length: 20 }, (_, i) => randomArray(i + 100, 1 + (i % 9)))]
  const script = `${python}\nimport json,sys\nprint(json.dumps([max_sub_array(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), JSON.stringify(nums)))
})
