import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/single-element-in-sorted-array.js'

// Independent oracle: XOR of every element. Paired values cancel, leaving the single value.
// It never searches, so it does not share the binary search's reasoning.
function oracle(nums) {
  return nums.reduce((acc, value) => acc ^ value, 0)
}

function makeRng(seed) {
  let x = seed
  return () => {
    x = (x * 1103515245 + 12345) & 0x7fffffff
    return x / 0x7fffffff
  }
}

// Valid input: choose distinct sorted values, pair each except the chosen single one, then sort the result.
function randomValid(rng) {
  const pairsCount = Math.floor(rng() * 12)
  const values = new Set()
  while (values.size < pairsCount + 1) values.add(Math.floor(rng() * 200))
  const sorted = [...values].sort((a, b) => a - b)
  const single = sorted[Math.floor(rng() * sorted.length)]
  const nums = []
  for (const value of sorted) {
    if (value === single) nums.push(value)
    else nums.push(value, value)
  }
  return nums.sort((a, b) => a - b)
}

test('binary search finds the single element and matches the XOR oracle on presets and random valid arrays', () => {
  const rng = makeRng(540)
  const cases = presets.map(preset => preset.nums)
  for (let k = 0; k < 500; k++) cases.push(randomValid(rng))
  for (const nums of cases) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(run.result, oracle(nums), JSON.stringify(nums))
  }
})

test('every valid small array is answered correctly, including the single element at each position', () => {
  for (let m = 1; m <= 5; m++) {
    for (let single = 0; single < m; single++) {
      const nums = []
      for (let v = 0; v < m; v++) {
        if (v === single) nums.push(v)
        else nums.push(v, v)
      }
      const run = buildTrace(parseInput(JSON.stringify(nums)))
      assert.equal(run.result, single, JSON.stringify(nums))
    }
  }
})

test('rejects arrays that break the official guarantees, with the reason', () => {
  assert.throws(() => parseInput('[1,2,2,3]'), /exactly twice except one/)
  assert.throws(() => parseInput('[1,1,2,2]'), /exactly twice except one/)
  assert.throws(() => parseInput('[2,2,1]'), /sorted/)
  assert.throws(() => parseInput('[1,1,2,2,3,3]'), /exactly twice except one/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[]'), /at least one element/)
  assert.throws(() => parseInput('"a"'), /array/)
  const longValid = [...Array.from({ length: VISUAL_LIMIT }, (_, k) => k).flatMap(k => [k, k]), 1000]
  assert.throws(() => parseInput(JSON.stringify(longValid)), /Visual limit/)
})

test('frames name known phases and pseudocode lines; the window only shrinks', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.nums))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).answer, run.result)
    let previous = null
    for (const frame of run.frames) {
      if (previous && frame.phase !== 'done') {
        assert.ok(frame.lo >= previous.lo && frame.hi <= previous.hi, 'window must not grow')
      }
      previous = frame
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,1,2,3,3,4,4,8,8]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random valid arrays', () => {
  const rng = makeRng(11)
  const cases = presets.map(preset => preset.nums)
  for (let k = 0; k < 120; k++) cases.push(randomValid(rng))
  const script = `${python}
import json, sys
print(json.dumps([singleNonDuplicate(nums) for nums in json.loads(sys.argv[1])]))`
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
