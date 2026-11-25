import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredPresets from '../../config/examples/search-in-rotated-sorted-array-ii.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: membership in the array, ignoring rotation entirely.
const oracle = ({ nums, target }) => nums.includes(target)

// Every non-decreasing list of length 1..5 over values 0..2, together with each of its rotations.
function rotatedLists() {
  const sorted = []
  const extend = (list, lastValue) => {
    if (list.length > 0) sorted.push(list)
    if (list.length === 5) return
    for (let value = lastValue; value <= 2; value++) extend([...list, value], value)
  }
  extend([], 0)
  const rotations = []
  for (const list of sorted) {
    for (let shift = 0; shift < list.length; shift++) {
      rotations.push([...list.slice(shift), ...list.slice(0, shift)])
    }
  }
  return rotations
}

test('every rotation of a short sorted list with duplicates agrees with the membership oracle', () => {
  for (const nums of rotatedLists()) {
    for (const target of [-1, 0, 1, 2, 3]) {
      const parsed = parseInput(JSON.stringify({ nums, target }))
      const run = buildTrace(parsed)
      assert.equal(run.result, oracle(parsed), `nums=${JSON.stringify(nums)} target=${target}`)
    }
  }
})

test('rejects invalid shapes, out-of-range values, non-rotated arrays and over-limit inputs', () => {
  assert.throws(() => parseInput('[1,2]'), /object/)
  assert.throws(() => parseInput('{"nums":[],"target":1}'), /non-empty/)
  assert.throws(() => parseInput('{"nums":[1,2],"target":"1"}'), /target must be an integer/)
  assert.throws(() => parseInput('{"nums":[1,2.5],"target":1}'), /integer/)
  assert.throws(() => parseInput('{"nums":[1,3,2,4],"target":1}'), /rotated/)
  assert.throws(() => parseInput('{"nums":[2,1,3],"target":1}'), /rotated/)
  assert.throws(() => parseInput(JSON.stringify({ nums: Array.from({ length: 21 }, () => 1), target: 1 })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const cases = [
    { nums: [6, 6, 9, 12, 12, 1, 1, 3, 6], target: 1 },
    { nums: [7, 7, 7, 2, 7, 7], target: 2 },
    { nums: [4, 4, 4, 4], target: 5 },
    { nums: [9], target: 9 },
  ]
  for (const parsed of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
    const last = run.frames.at(-1)
    assert.ok(['found', 'not_found'].includes(last.phase))
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(authoredPresets[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('the authored presets are valid inputs and their results match the oracle', () => {
  for (const preset of authoredPresets) {
    const parsed = parseInput(JSON.stringify({ nums: preset.nums, target: preset.target }))
    assert.equal(buildTrace(parsed).result, oracle(parsed), preset.label)
  }
})

test('Python solution agrees with the oracle on the rotations above', () => {
  const cases = []
  for (const nums of rotatedLists()) for (const target of [-1, 0, 1, 2, 3]) cases.push({ nums, target })
  const script = `${python}
import json, sys
out = [search(c["nums"], c["target"]) for c in json.loads(sys.argv[1])]
print(json.dumps(out))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(output)
  cases.forEach((parsed, index) => assert.equal(results[index], oracle(parsed), JSON.stringify(parsed)))
})
