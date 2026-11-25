import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every index triple i < j < k directly, with no sorting.
function oracle(nums, target) {
  let count = 0
  for (let i = 0; i < nums.length; i += 1) {
    for (let j = i + 1; j < nums.length; j += 1) {
      for (let k = j + 1; k < nums.length; k += 1) {
        if (nums[i] + nums[j] + nums[k] < target) count += 1
      }
    }
  }
  return count
}

// Deterministic pseudo-random cases, with duplicates likely at this small value range.
function cases(seed, count) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state }
  return Array.from({ length: count }, () => {
    const length = next() % 13
    const nums = Array.from({ length }, () => (next() % 21) - 10)
    const target = (next() % 31) - 15
    return { nums, target }
  })
}

test('random cases with duplicates match the O(n^3) index-triple oracle', () => {
  for (const { nums, target } of cases(3, 300)) {
    const run = buildTrace(parseInput(JSON.stringify([nums, target])))
    assert.equal(run.result, oracle(nums, target), `nums=${JSON.stringify(nums)} target=${target}`)
  }
})

test('authored presets match the oracle', () => {
  const presets = [[[-7, -3, 1, 4, 8, 12], 9], [[4, 7, 10], 3], [[1, 2, 3, 4], 20], [[3, 8], 12], [[1, 2, 3, 4], 8]]
  for (const [nums, target] of presets) {
    assert.equal(buildTrace(parseInput(JSON.stringify([nums, target]))).result, oracle(nums, target))
  }
})

test('input parsing rejects wrong shapes and non-integers', () => {
  assert.throws(() => parseInput('[1,2,3]'), /\[nums, target\]/)
  assert.throws(() => parseInput('[[1,2.5],3]'), /integer/)
  assert.throws(() => parseInput('[[1,2],"x"]'), /target must be an integer/)
  assert.throws(() => parseInput('{"nums":[1]}'), /\[nums, target\]/)
  assert.throws(() => parseInput(JSON.stringify([Array.from({ length: 61 }, (_, i) => i), 5])), /Visual limit/)
})

test('frames name known phases, valid pseudocode lines, and end with the count', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[[-7,-3,1,4,8,12],9]', '[[4,7,10],3]', '[[3,8],12]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.count, run.result)
  }
})

test('every pseudocode line a frame highlights has a Python line', () => {
  const used = new Set(buildTrace(parseInput('[[-7,-3,1,4,8,12],9]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random cases', () => {
  const inputs = [...cases(8, 60).map(({ nums, target }) => [nums, target]), [[-7, -3, 1, 4, 8, 12], 9], [[1, 2, 3, 4], 8]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([three_sum_smaller(n, t) for n, t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach(([nums, target], index) => assert.equal(results[index], oracle(nums, target), `nums=${JSON.stringify(nums)}`))
})
