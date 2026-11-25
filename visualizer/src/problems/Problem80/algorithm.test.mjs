import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredPresets from '../../config/examples/local--80.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count each value in the sorted list and keep at most two copies of it.
function oracle(nums) {
  const prefix = []
  for (const value of nums) {
    const copies = prefix.filter(kept => kept === value).length
    if (copies < 2) prefix.push(value)
  }
  return { k: prefix.length, prefix }
}

// Every non-decreasing list of length 1..6 over values 0..3.
function sortedLists() {
  const lists = []
  const extend = (list, lastValue) => {
    if (list.length > 0) lists.push(list)
    if (list.length === 6) return
    for (let value = lastValue; value <= 3; value++) extend([...list, value], value)
  }
  extend([], 0)
  return lists
}

test('every short sorted list matches the count-based oracle', () => {
  for (const nums of sortedLists()) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.deepEqual(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('rejects unsorted, non-integer, empty and over-limit inputs', () => {
  assert.throws(() => parseInput('[2,1]'), /non-decreasing/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[]'), /at least one/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 41 }, () => 1))), /Visual limit/)
  assert.throws(() => parseInput('[10001]'), /-10000 to 10000/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[1], [1, 1, 1], [-4, -4, -4, -1, 2, 2, 2, 2, 7, 7, 11, 11, 11]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.write, run.result.k)
    assert.deepEqual(last.nums.slice(0, run.result.k), run.result.prefix)
    // Snapshots are independent: each frame owns its own array.
    assert.notEqual(run.frames[0].nums, run.frames[1].nums)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[1,1,2,2,2,3]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('the authored presets are valid inputs', () => {
  for (const preset of authoredPresets) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(preset.nums)), preset.label)
  }
})

test('Python solution agrees with the oracle on the lists above', () => {
  const lists = [...sortedLists(), ...authoredPresets.map(preset => preset.nums)]
  const script = `${python}
import json, sys
out = []
for nums in json.loads(sys.argv[1]):
    copy = list(nums)
    k = remove_duplicates(copy)
    out.append({"k": k, "prefix": copy[:k]})
print(json.dumps(out))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(lists)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(output)
  lists.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
