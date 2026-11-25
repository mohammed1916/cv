import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every contiguous window and keep the longest one made only of 1s.
// Cubic brute force, so it shares no logic with the single-pass solver.
function oracle(nums) {
  let best = 0
  for (let start = 0; start < nums.length; start++) {
    for (let end = start; end < nums.length; end++) {
      const window = nums.slice(start, end + 1)
      if (window.every(bit => bit === 1)) best = Math.max(best, window.length)
    }
  }
  return best
}

test('every binary array of length one to ten matches the window oracle', () => {
  for (let length = 1; length <= 10; length++) {
    for (let mask = 0; mask < 1 << length; mask++) {
      const nums = Array.from({ length }, (_, bit) => (mask >> bit) & 1)
      const run = buildTrace(nums)
      assert.equal(run.result, oracle(nums), `nums=${nums.join(',')}`)
    }
  }
})

test('parses comma or space separated bits and rejects invalid input', () => {
  assert.deepEqual(parseInput('1,1,0 1'), [1, 1, 0, 1])
  assert.throws(() => parseInput(''), /Enter a binary array/)
  assert.throws(() => parseInput('1,2'), /only 0 and 1/)
  assert.throws(() => parseInput(Array(41).fill(1).join(',')), /visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[0], [1], [1, 1, 0, 1, 1, 1, 0, 1], [0, 0, 0, 0]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 0, 1, 1]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const cases = [[1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1], [1, 1, 1, 1, 1], [0, 0, 0, 0], [1, 0, 1, 0, 1, 0], [], [0, 1, 1, 0, 1]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_max_consecutive_ones(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, index) => assert.equal(results[index], oracle(nums), `nums=${nums.join(',')}`))
})
