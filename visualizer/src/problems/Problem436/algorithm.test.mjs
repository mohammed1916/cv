import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each interval, scan every start and keep the smallest start >= end.
function oracle(intervals) {
  return intervals.map(([, end]) => {
    let bestStart = Infinity
    let bestIndex = -1
    intervals.forEach(([start], index) => {
      if (start >= end && start < bestStart) {
        bestStart = start
        bestIndex = index
      }
    })
    return bestIndex
  })
}

const CASES = [
  [[1, 2]],
  [[4, 9]],
  [[1, 4], [4, 9], [9, 13]],
  [[1, 12], [3, 10], [5, 8]],
  [[12, 17], [2, 6], [8, 11], [18, 23], [6, 8]],
  [[3, 4], [1, 2], [2, 3]],
  [[-5, -1], [0, 0], [-1, 7]],
]

test('binary-search answers match the brute-force oracle on representative and boundary inputs', () => {
  for (const intervals of CASES) {
    const run = buildTrace(parseInput(JSON.stringify(intervals)))
    assert.deepEqual(run.result, oracle(intervals), JSON.stringify(intervals))
  }
})

test('pseudo-random unique-start cases match the oracle', () => {
  let seed = 7
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648)
  for (let round = 0; round < 60; round++) {
    const size = 1 + (next() % 9)
    const starts = new Set()
    while (starts.size < size) starts.add(next() % 40 - 10)
    const intervals = [...starts].map(start => [start, start + next() % 6])
    const run = buildTrace(parseInput(JSON.stringify(intervals)))
    assert.deepEqual(run.result, oracle(intervals), JSON.stringify(intervals))
  }
})

test('rejects malformed input and violations of the official constraints', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('{"a":1}'), /must be a JSON array/)
  assert.throws(() => parseInput('[[3,1]]'), /start <= end|start <= end/)
  assert.throws(() => parseInput('[[1,2],[1,3]]'), /unique/)
  assert.throws(() => parseInput('[[1]]'), /pair/)
})

test('frames name known phases and existing pseudocode lines, with complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const intervals of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(intervals))
    assert.equal(run.frames.at(-1).phase, 'complete')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    run.frames.forEach(frame => assert.equal(frame.result.length, intervals.length))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(CASES[4]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_right_interval(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((intervals, index) => assert.deepEqual(results[index], oracle(intervals), JSON.stringify(intervals)))
})
