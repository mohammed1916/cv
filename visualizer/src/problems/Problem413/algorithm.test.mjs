import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solve, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--413.js'

// Independent oracle: test every contiguous window of length >= 3 directly.
function oracle(nums) {
  let count = 0
  for (let start = 0; start < nums.length; start++) {
    for (let end = start + 2; end < nums.length; end++) {
      const step = nums[start + 1] - nums[start]
      let arithmetic = true
      for (let k = start + 1; k <= end; k++) {
        if (nums[k] - nums[k - 1] !== step) { arithmetic = false; break }
      }
      if (arithmetic) count++
    }
  }
  return count
}

// Deterministic pseudo-random arrays so failures are reproducible.
function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('solver and trace match the window oracle on random small arrays', () => {
  const random = seeded(413)
  for (let trial = 0; trial < 400; trial++) {
    const length = Math.floor(random() * 12)
    const nums = Array.from({ length }, () => Math.floor(random() * 11) - 5)
    assert.equal(solve(nums), oracle(nums), `solve ${JSON.stringify(nums)}`)
    assert.equal(buildTrace(nums).result, oracle(nums), `trace ${JSON.stringify(nums)}`)
  }
})

test('authored presets agree with the oracle and produce valid workspace runs', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const nums = parseInput(JSON.stringify(preset.nums))
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.result, oracle(preset.nums), preset.label)
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).total, run.result)
  }
})

test('frames are independent snapshots of the dp array', () => {
  const run = buildTrace([2, 5, 8, 11, 7])
  run.frames.forEach(frame => assert.equal(frame.dp.length, 5))
  // The dp row of the first frame is all zeros and never shows later values.
  assert.deepEqual(run.frames[0].dp, [0, 0, 0, 0, 0])
  assert.ok(run.frames.some(frame => frame.phase === 'extend' && frame.i === 3 && frame.dp[3] === 2))
})

test('parseInput rejects malformed input and official-constraint violations', () => {
  assert.throws(() => parseInput('[1,2.5]'), /JSON array of integers/)
  assert.throws(() => parseInput('{"nums":[1]}'), /JSON array of integers/)
  assert.throws(() => parseInput('[]'), /between 1 and 5000/)
  assert.throws(() => parseInput('[1001,2,3]'), /between -1000 and 1000/)
  assert.throws(() => parseInput(JSON.stringify(Array(5001).fill(1))), /between 1 and 5000/)
})

test('every frame names a known phase and an existing pseudocode line', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[], [1], [1, 2, 3], [1, 3, 5, 6, 7, 8]]) {
    assertWorkspaceRun(algorithm, buildTrace(nums))
  }
  const used = new Set(buildTrace([1, 2, 3, 5]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing Python map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[], [1, 2], [2, 5, 8, 11, 7, 3, -1, 4, 9, 14], [6, 6, 6, 6, 6], [1, 2, 4, 8]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([number_of_arithmetic_slices(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
