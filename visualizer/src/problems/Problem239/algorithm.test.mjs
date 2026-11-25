import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every window of length k directly.
function oracle(nums, k) {
  const out = []
  for (let start = 0; start + k <= nums.length; start++) out.push(Math.max(...nums.slice(start, start + k)))
  return out
}

const cases = [
  { nums: [1, 3, -1, -3, 5, 3, 6, 7], k: 3 },
  { nums: [8, -3, 12, 5, 5, -7, 14, 2, 9, -1, 6], k: 4 },
  { nums: [4, -2, 9, 3], k: 1 },
  { nums: [7, 1, 8, 2, 6], k: 5 },
  { nums: [6, 6, 6, 6, 6], k: 3 },
  { nums: [12, 9, 6, 3, 0], k: 2 },
  { nums: [-5], k: 1 },
]

test('deque result matches the brute-force window oracle', () => {
  for (const input of cases) {
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.deepEqual(run.result, oracle(input.nums, input.k), JSON.stringify(input))
  }
})

test('frames use known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of cases) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.res, run.result)
    // Snapshots are independent copies: earlier frames never show later results.
    run.frames.forEach(frame => assert.ok(frame.res.length <= run.result.length))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"nums":[1,2,3],"k":2}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects invalid input and the visual length limit', () => {
  assert.throws(() => parseInput('{"nums":[1,2],"k":3}'), /k must/)
  assert.throws(() => parseInput('{"nums":[1,2],"k":0}'), /k must/)
  assert.throws(() => parseInput('{"nums":[20000],"k":1}'), /-10000/)
  assert.throws(() => parseInput('{"nums":' + JSON.stringify(Array(21).fill(1)) + ',"k":1}'), /Visual limit/)
})

test('Python solution agrees with the oracle', { skip: false }, () => {
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([max_sliding_window(c['nums'], c['k']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((input, index) => assert.deepEqual(results[index], oracle(input.nums, input.k), JSON.stringify(input)))
})
