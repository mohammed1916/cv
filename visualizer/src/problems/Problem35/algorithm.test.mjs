import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the first index whose value is at least the target, or the length if none is.
function oracle(nums, target) {
  const index = nums.findIndex(value => value >= target)
  return index < 0 ? nums.length : index
}

// Every strictly increasing list of the given length drawn from `values`.
function strictLists(length, values, start = 0) {
  if (length === 0) return [[]]
  return values.slice(start).flatMap((value, offset) =>
    strictLists(length - 1, values, start + offset + 1).map(rest => [value, ...rest]))
}

test('every strictly increasing list up to length five matches the oracle for targets around it', () => {
  const values = [0, 2, 4, 6, 8]
  for (let length = 1; length <= 5; length++) {
    for (const nums of strictLists(length, values)) {
      for (const target of [-1, 0, 1, 3, 4, 5, 8, 9]) {
        const run = buildTrace({ nums, target })
        assert.equal(run.result, oracle(nums, target), `nums=${JSON.stringify(nums)} target=${target}`)
      }
    }
  }
})

test('parseInput enforces the strictly increasing, bounded form and rejects bad JSON', () => {
  assert.deepEqual(parseInput('{"nums":[1,3,5,6],"target":5}'), { nums: [1, 3, 5, 6], target: 5 })
  assert.throws(() => parseInput('[1,3]'), /"nums"/)
  assert.throws(() => parseInput('{"nums":[],"target":1}'), /at least one/)
  assert.throws(() => parseInput('{"nums":[1,1],"target":1}'), /strictly increasing/)
  assert.throws(() => parseInput('{"nums":[2,1],"target":1}'), /strictly increasing/)
  assert.throws(() => parseInput('{"nums":[1],"target":20000}'), /between/)
  assert.throws(() => parseInput('{"nums":[1,2'), /JSON object/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const cases = [
    { nums: [7], target: 7 },
    { nums: [4, 8, 12], target: 1 },
    { nums: [4, 8, 12], target: 19 },
    { nums: [4, 8, 12], target: 10 },
    { nums: [-18, -11, -5, 0, 4, 9, 16, 23, 31, 42], target: 16 },
  ]
  for (const parsed of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
    const last = run.frames.at(-1)
    assert.ok(['found', 'done'].includes(last.phase))
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [1, 3, 5, 7, 9, 11], target: 6 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const cases = [
    { nums: [1, 3, 5, 6], target: 5 },
    { nums: [1, 3, 5, 6], target: 2 },
    { nums: [1, 3, 5, 6], target: 7 },
    { nums: [1, 3, 5, 6], target: 0 },
    { nums: [7], target: 7 },
    { nums: [7], target: 3 },
    { nums: [-10, -4, 0, 9, 10000], target: 9 },
  ]
  const script = `${python}\nimport json, sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([search_insert(c['nums'], c['target']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.nums, c.target), JSON.stringify(c)))
})
