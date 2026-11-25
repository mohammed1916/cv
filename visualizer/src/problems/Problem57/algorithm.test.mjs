import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort the new interval together with the existing ones, then merge every
// group that shares a point (touching counts as overlapping for closed intervals).
function oracle(intervals, newInterval) {
  const all = [...intervals.map(pair => [...pair]), [...newInterval]].sort((a, b) => a[0] - b[0])
  const merged = []
  for (const [start, end] of all) {
    const last = merged[merged.length - 1]
    if (last && start <= last[1]) last[1] = Math.max(last[1], end)
    else merged.push([start, end])
  }
  return merged
}

function sampleCases() {
  let seed = 4242
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const cases = []
  for (let k = 0; k < 300; k++) {
    const count = Math.floor(next() * 6)
    const intervals = []
    let cursor = 0
    for (let j = 0; j < count; j++) {
      const start = cursor + 1 + Math.floor(next() * 3) // gap of at least 1, so no touching
      const end = start + Math.floor(next() * 4)
      intervals.push([start, end])
      cursor = end
    }
    const newStart = Math.floor(next() * (cursor + 4))
    cases.push({ intervals, newInterval: [newStart, newStart + Math.floor(next() * 6)] })
  }
  return cases
}

test('result matches the sort-and-merge oracle on deterministic random cases', () => {
  for (const testCase of sampleCases()) {
    const run = buildTrace(parseInput(JSON.stringify(testCase)))
    assert.deepEqual(run.result, oracle(testCase.intervals, testCase.newInterval), JSON.stringify(testCase))
  }
})

test('authored presets agree with the oracle, including the empty list', () => {
  const presets = [
    { intervals: [[1, 3], [6, 8], [11, 14], [17, 20], [24, 28]], newInterval: [7, 25] },
    { intervals: [[5, 8], [12, 16]], newInterval: [1, 3] },
    { intervals: [[2, 5], [8, 11]], newInterval: [15, 19] },
    { intervals: [[2, 12], [16, 20]], newInterval: [5, 8] },
    { intervals: [], newInterval: [4, 9] },
  ]
  for (const testCase of presets) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(testCase))).result, oracle(testCase.intervals, testCase.newInterval))
  }
})

test('touching endpoints merge (closed intervals)', () => {
  const run = buildTrace({ intervals: [[1, 2], [5, 6]], newInterval: [2, 5] })
  assert.deepEqual(run.result, [[1, 6]])
})

test('rejects malformed input and unsorted or overlapping intervals', () => {
  assert.throws(() => parseInput('[1,2]'), /object/)
  assert.throws(() => parseInput('{"intervals":[],"newInterval":[5,2]}'), /newInterval/)
  assert.throws(() => parseInput('{"intervals":[[3,4],[1,2]],"newInterval":[5,6]}'), /sorted by start/)
  assert.throws(() => parseInput('{"intervals":[[1,4],[4,6]],"newInterval":[0,1]}'), /sorted by start/)
  assert.throws(() => parseInput('{"intervals":[[1,2]]}'), /newInterval/)
  assert.throws(() => parseInput('nope'), /JSON object/)
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const cases = [
    { intervals: [[1, 3], [6, 8]], newInterval: [4, 5] },
    { intervals: [[1, 3], [6, 8], [11, 14]], newInterval: [7, 25] },
    { intervals: [], newInterval: [4, 9] },
  ]
  for (const testCase of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(testCase))
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ intervals: [[1, 3], [6, 8]], newInterval: [4, 5] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative cases', () => {
  const cases = [
    { intervals: [[1, 3], [6, 8], [11, 14], [17, 20], [24, 28]], newInterval: [7, 25] },
    { intervals: [[1, 5]], newInterval: [0, 0] },
    { intervals: [[1, 2], [5, 6]], newInterval: [2, 5] },
    { intervals: [], newInterval: [4, 9] },
    { intervals: [[2, 12], [16, 20]], newInterval: [5, 8] },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([insert(c['intervals'], c['newInterval']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(c => oracle(c.intervals, c.newInterval)))
})
