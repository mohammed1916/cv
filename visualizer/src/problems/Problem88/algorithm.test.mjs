import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the merged multiset, sorted from scratch.
function oracle(nums1, m, nums2) {
  return [...nums1.slice(0, m), ...nums2].sort((x, y) => x - y)
}

// Every sorted list of up to three values from a small set (multisets, so each appears once).
function sortedLists(values, maxLength) {
  const out = [[]]
  const build = (start, prefix) => {
    if (prefix.length === maxLength) return
    for (let index = start; index < values.length; index++) {
      const next = [...prefix, values[index]]
      out.push(next)
      build(index, next)
    }
  }
  build(0, [])
  return out
}

function padded(list, total) {
  return [...list, ...new Array(total - list.length).fill(0)]
}

test('every pair of sorted lists of up to three values from {-2..3} merges to the sorted oracle', () => {
  const lists = sortedLists([-2, -1, 0, 1, 2, 3], 3)
  for (const left of lists) {
    for (const right of lists) {
      const m = left.length
      const n = right.length
      if (m + n === 0) continue
      const nums1 = padded(left, m + n)
      const run = buildTrace({ nums1, m, nums2: right, n })
      assert.deepEqual(run.result, oracle(nums1, m, right), `nums1=${JSON.stringify(nums1)} m=${m} nums2=${JSON.stringify(right)}`)
    }
  }
})

test('rejects input that breaks the official constraints', () => {
  assert.throws(() => parseInput('{"nums1":[1,2],"m":3,"nums2":[],"n":0}'), /m \+ n slots/)
  assert.throws(() => parseInput('{"nums1":[1,0],"m":1,"nums2":[2,3],"n":1}'), /nums2 must have n values/)
  assert.throws(() => parseInput('{"nums1":[3,1,0],"m":2,"nums2":[2],"n":1}'), /sorted/)
  assert.throws(() => parseInput('{"nums1":[1,0,0],"m":1,"nums2":[5,2],"n":2}'), /nums2 must be sorted/)
  assert.throws(() => parseInput('{"nums1":[],"m":0,"nums2":[],"n":0}'), /between 1 and 200/)
  assert.throws(() => parseInput('{"nums1":[1,0],"m":1,"nums2":[1.5],"n":1}'), /integers/)
})

test('frames name known phases and existing pseudocode lines, and the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const presets = [
    { nums1: [-8, -2, 4, 11, 18, 0, 0, 0, 0], m: 5, nums2: [-5, 4, 9, 23], n: 4 },
    { nums1: [0, 0, 0], m: 0, nums2: [3, 7, 12], n: 3 },
    { nums1: [2, 5, 9], m: 3, nums2: [], n: 0 },
  ]
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(preset))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.a, run.result)
    assert.deepEqual(run.result, oracle(preset.nums1, preset.m, preset.nums2))
  }
})

test('every pseudocode line used in a frame has a non-blank Python line', () => {
  const pythonLines = python.split('\n')
  const used = new Set(buildTrace({ nums1: [1, 3, 5, 0, 0], m: 3, nums2: [2, 4], n: 2 }).frames.map(frame => frame.activeLine))
  for (const line of used) {
    const target = pythonLineMap[line]
    assert.ok(target, `missing map for line ${line}`)
    assert.ok(pythonLines[target - 1]?.trim(), `python line ${target} is blank`)
  }
})

test('Python solution agrees with the oracle on the walkthrough presets and exhaustive small pairs', () => {
  const lists = sortedLists([-2, -1, 0, 1, 2, 3], 3)
  const cases = []
  for (const left of lists) for (const right of lists) {
    if (left.length + right.length > 0) cases.push({ nums1: padded(left, left.length + right.length), m: left.length, nums2: right, n: right.length })
  }
  const script = `${python}
import json, sys
results = []
for case in json.loads(sys.argv[1]):
    results.append(merge(list(case['nums1']), case['m'], list(case['nums2']), case['n']))
print(json.dumps(results))`
  let stdout
  try {
    stdout = execFileSync('python3', ['-I', '-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(stdout)
  cases.forEach((c, index) => assert.deepEqual(results[index], oracle(c.nums1, c.m, c.nums2), `case ${JSON.stringify(c)}`))
})
