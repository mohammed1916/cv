import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/product-of-array-except-self.js'

// Independent oracle: for each index, multiply every other element directly (no division, no prefix/suffix).
// The + 0 turns -0 (from a negative times zero) into 0, so deepEqual compares plain integers.
const oracle = nums => nums.map((_, i) => nums.reduce((product, value, j) => (j === i ? product : product * value), 1) + 0)

test('every array of length 2..4 over {-2,0,3} matches the direct-product oracle', () => {
  const pool = [-2, 0, 3]
  const arrays = []
  const build = prefix => {
    if (prefix.length >= 2) arrays.push(prefix)
    if (prefix.length === 4) return
    for (const value of pool) build([...prefix, value])
  }
  build([])
  for (const nums of arrays) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.deepEqual(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
  assert.ok(arrays.length > 100)
})

test('authored presets match the oracle and pass workspace validation', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(example.nums))))
    assert.deepEqual(run.result, oracle(example.nums), example.label)
  }
})

test('rejects malformed input, too-short arrays and the visual cap', () => {
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[5]'), /at least two/)
  assert.throws(() => parseInput('[1.5, 2]'), /integer/)
  assert.throws(() => parseInput(JSON.stringify(new Array(11).fill(1))), /Visual limit/)
})

test('frames show both passes, and the last frame holds the answer', () => {
  const run = buildTrace([1, 2, 3, 4])
  assert.deepEqual(run.result, [24, 12, 8, 6])
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.ok(run.frames.some(frame => frame.phase === 'left_assign'))
  assert.ok(run.frames.some(frame => frame.phase === 'right_assign'))
  assert.deepEqual(run.frames[0].output, [1, 1, 1, 1])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([-2, 3, 1, -4]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on authored and extra arrays', () => {
  const cases = authoredExamples.map(example => example.nums).concat([[0, 0], [5, -3], [2, 2, 2, 2]])
  const script = `${python}
import json, sys
cases = json.loads(sys.argv[1])
print(json.dumps([product_except_self(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), `case ${index}`))
})
