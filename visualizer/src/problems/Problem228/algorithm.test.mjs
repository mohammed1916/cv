import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a run starts where the previous value is not one less, and ends where the next
// value is not one more. Pair the starts with the ends in order (a different formulation from the scan).
function oracle(nums) {
  const starts = nums.filter((value, index) => index === 0 || nums[index - 1] !== value - 1)
  const ends = nums.filter((value, index) => index === nums.length - 1 || nums[index + 1] !== value + 1)
  return starts.map((start, index) => start === ends[index] ? String(start) : `${start}->${ends[index]}`)
}

let seed = 31337
const rand = n => {
  seed = (seed * 1103515245 + 12345) % 2147483648
  return seed % n
}
function randomSorted() {
  const count = rand(21)
  const values = []
  let current = -50 + rand(20)
  for (let k = 0; k < count; k++) {
    values.push(current)
    current += rand(3) === 0 ? 2 + rand(3) : 1
  }
  return values
}

test('hand-checked inputs: the expected ranges are written out', () => {
  assert.deepEqual(buildTrace(parseInput('[0, 1, 2, 4, 6, 7]')).result, ['0->2', '4', '6->7'])
  assert.deepEqual(buildTrace(parseInput('[3, 4, 5, 6, 7]')).result, ['3->7'])
  assert.deepEqual(buildTrace(parseInput('[2, 5, 8, 11]')).result, ['2', '5', '8', '11'])
  assert.deepEqual(buildTrace(parseInput('[]')).result, [])
  assert.deepEqual(buildTrace(parseInput('[-3, -2, 0]')).result, ['-3->-2', '0'])
})

test('hand-checked inputs agree with the boundary oracle', () => {
  for (const nums of [[0, 1, 2, 4, 6, 7], [3, 4, 5, 6, 7], [2, 5, 8, 11], [], [-3, -2, 0], [-1]]) {
    assert.deepEqual(oracle(nums), buildTrace(nums).result, JSON.stringify(nums))
  }
})

test('random sorted unique inputs match the oracle', () => {
  for (let trial = 0; trial < 400; trial++) {
    const nums = randomSorted()
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
})

test('the 32-bit edges form valid ranges', () => {
  const nums = [-(2 ** 31), -(2 ** 31) + 1, 2 ** 31 - 2, 2 ** 31 - 1]
  assert.deepEqual(buildTrace(parseInput(JSON.stringify(nums))).result, ['-2147483648->-2147483647', '2147483646->2147483647'])
})

test('rejects too many values, out-of-range values, duplicates and unsorted input', () => {
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 21 }, (_, i) => i * 2))), /At most 20/)
  assert.throws(() => parseInput(`[${2 ** 31}]`), /32-bit/)
  assert.throws(() => parseInput('[1.5]'), /32-bit/)
  assert.throws(() => parseInput('[1, 1]'), /strictly ascending/)
  assert.throws(() => parseInput('[3, 1]'), /strictly ascending/)
  assert.throws(() => parseInput('[1, 2'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines; the final frame lists every range', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[0, 1, 2, 4, 6, 7], [], [9]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(nums))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).ranges, run.result)
  }
})

test('frame snapshots are independent: earlier frames never list later ranges', () => {
  const run = buildTrace([0, 1, 2, 4, 6, 7])
  const counts = run.frames.map(frame => frame.ranges.length)
  // init, start 0, extend 1, extend 2, close 0->2, start 4, close 4, start 6, extend 7, close 6->7, done
  assert.deepEqual(counts, [0, 0, 0, 0, 1, 1, 2, 2, 2, 3, 3])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 2, 5]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and random inputs', () => {
  const inputs = [[0, 1, 2, 4, 6, 7], [3, 4, 5, 6, 7], [2, 5, 8, 11], [], [-3, -2, 0]]
  for (let trial = 0; trial < 80; trial++) inputs.push(randomSorted())
  const script = `${python}\nimport json, sys\nprint(json.dumps([summary_ranges(nums) for nums in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), JSON.stringify(nums)))
})
