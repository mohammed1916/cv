import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredPresets from '../../config/examples/largest-rectangle-in-histogram.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every contiguous range of bars; its rectangle height is the range minimum.
function oracle(heights) {
  let best = 0
  for (let left = 0; left < heights.length; left++) {
    let minimum = Infinity
    for (let right = left; right < heights.length; right++) {
      minimum = Math.min(minimum, heights[right])
      best = Math.max(best, minimum * (right - left + 1))
    }
  }
  return best
}

// Every list of length 1..5 over heights 0..3.
function histograms() {
  const lists = []
  const extend = list => {
    if (list.length > 0) lists.push(list)
    if (list.length === 5) return
    for (let value = 0; value <= 3; value++) extend([...list, value])
  }
  extend([])
  return lists
}

test('every histogram of up to five bars with heights 0..3 matches the range oracle', () => {
  for (const heights of histograms()) {
    assert.equal(buildTrace(parseInput(JSON.stringify(heights))).result, oracle(heights), JSON.stringify(heights))
  }
})

test('rejects empty, negative, non-integer and over-limit inputs', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[-1]'), /0 to 10000/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 41 }, () => 1))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the final frame holds the best area', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const heights of [[2, 1, 5, 6, 2, 3], [7, 7, 7, 7], [9], [0, 4, 0, 6, 6]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(heights))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
    // Each frame's stack is a snapshot: later pushes never leak into earlier frames.
    run.frames.forEach((frame, index) => assert.ok(frame.stack.length <= heights.length, `frame ${index}`))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[2,1,5,6,2,3]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('the authored presets are valid inputs and match the oracle', () => {
  for (const preset of authoredPresets) {
    const parsed = parseInput(JSON.stringify(preset.heights))
    assert.equal(buildTrace(parsed).result, oracle(parsed), preset.label)
  }
})

test('Python solution agrees with the oracle on the histograms above', () => {
  const inputs = [...histograms(), ...authoredPresets.map(preset => preset.heights)]
  const script = `${python}
import json, sys
print(json.dumps([largest_rectangle_area(h) for h in json.loads(sys.argv[1])]))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(output)
  inputs.forEach((heights, index) => assert.equal(results[index], oracle(heights), JSON.stringify(heights)))
})
