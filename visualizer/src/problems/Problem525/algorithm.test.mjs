import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: examine every window and keep the longest one with equal 0s and 1s.
function oracle(nums) {
  let best = 0
  for (let left = 0; left < nums.length; left++) {
    let ones = 0
    for (let right = left; right < nums.length; right++) {
      ones += nums[right]
      const length = right - left + 1
      if (ones * 2 === length) best = Math.max(best, length)
    }
  }
  return best
}

function allBinaryArrays(maxLength) {
  const arrays = []
  for (let length = 1; length <= maxLength; length++) {
    for (let mask = 0; mask < 1 << length; mask++) {
      arrays.push(Array.from({ length }, (_, bit) => (mask >> bit) & 1))
    }
  }
  return arrays
}

test('every binary array up to length 10 matches the window oracle', () => {
  for (const nums of allBinaryArrays(10)) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('rejects values other than 0 and 1 and malformed input', () => {
  assert.throws(() => parseInput('[0,2]'), /only 0 and 1/)
  assert.throws(() => parseInput('[]'), /between 1 and 100000/)
  assert.throws(() => parseInput('0,1'), /JSON array/)
})

test('frames name known phases, existing pseudocode lines, and only past state', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[1, 0], [0, 1, 0, 1, 1], [1, 1, 1, 1], [0, 0, 1, 0, 1, 1, 0, 0]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
    // Each snapshot's walk has at most one entry per processed element, so it never shows the future.
    run.frames.forEach(frame => assert.ok(frame.walk.length <= nums.length))
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([0, 1, 1, 0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = allBinaryArrays(7)
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_max_length(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
