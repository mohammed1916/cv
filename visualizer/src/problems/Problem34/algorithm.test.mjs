import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: scan every index and keep the smallest and largest matching positions.
function oracle(nums, target) {
  let first = -1
  let last = -1
  nums.forEach((value, index) => {
    if (value === target) {
      if (first < 0) first = index
      last = index
    }
  })
  return first < 0 ? [-1, -1] : [first, last]
}

// All non-decreasing lists of the given length drawn from `values`.
function sortedLists(length, values, start = 0) {
  if (length === 0) return [[]]
  return values.slice(start).flatMap((value, offset) =>
    sortedLists(length - 1, values, start + offset).map(rest => [value, ...rest]))
}

test('every sorted list up to length five matches the linear-scan oracle', () => {
  const values = [0, 1, 2, 3]
  for (let length = 0; length <= 5; length++) {
    for (const nums of sortedLists(length, values)) {
      for (const target of [-1, 0, 1, 2, 3, 4]) {
        const run = buildTrace({ nums, target })
        assert.deepEqual(run.result, oracle(nums, target), `nums=${JSON.stringify(nums)} target=${target}`)
      }
    }
  }
})

test('parseInput accepts the JSON object form and rejects invalid lists', () => {
  assert.deepEqual(parseInput('{"nums":[1,2,2],"target":2}'), { nums: [1, 2, 2], target: 2 })
  assert.throws(() => parseInput('not json'), /JSON object/)
  assert.throws(() => parseInput('{"nums":[3,1],"target":1}'), /non-decreasing/)
  assert.throws(() => parseInput('{"nums":[1.5],"target":1}'), /integer/)
  assert.throws(() => parseInput('{"nums":[1],"target":2000000000}'), /between/)
  assert.throws(() => parseInput('{"nums":[1,2],"target":"2"}'), /target/)
  const long = JSON.stringify({ nums: Array.from({ length: 41 }, (_, i) => i), target: 3 })
  assert.throws(() => parseInput(long), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame records the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const cases = [
    { nums: [], target: 4 },
    { nums: [4], target: 4 },
    { nums: [-5, -2, 0, 4, 4, 4, 4, 8, 11, 15], target: 4 },
    { nums: [2, 2, 6, 8], target: 4 },
    { nums: [9, 9, 9, 9], target: 9 },
  ]
  for (const parsed of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.first === null ? [-1, -1] : [last.first, last.last], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [1, 2, 3, 4, 5], target: 3 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const cases = [
    { nums: [], target: 1 },
    { nums: [5, 7, 7, 8, 8, 10], target: 8 },
    { nums: [5, 7, 7, 8, 8, 10], target: 6 },
    { nums: [5, 7, 7, 8, 8, 10], target: 11 },
    { nums: [1, 1, 1, 1], target: 1 },
    { nums: [-3, 0, 0, 0, 2], target: 0 },
  ]
  const script = `${python}\nimport json, sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([search_range(c['nums'], c['target']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.deepEqual(results[index], oracle(c.nums, c.target), JSON.stringify(c)))
})
