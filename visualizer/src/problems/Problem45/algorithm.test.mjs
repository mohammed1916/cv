import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: quadratic dynamic programming over every possible last jump,
// dp[i] = fewest jumps to reach index i (Infinity when unreachable). Not the greedy solver.
function oracle(nums) {
  const n = nums.length
  const dp = Array(n).fill(Infinity)
  dp[0] = 0
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] !== Infinity && j + nums[j] >= i) dp[i] = Math.min(dp[i], dp[j] + 1)
    }
  }
  return dp[n - 1]
}

test('random reachable arrays agree with the quadratic oracle', () => {
  let seed = 45
  // Use high bits: the low bits of this generator repeat in short cycles.
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  let checked = 0
  for (let t = 0; t < 600; t++) {
    const nums = Array.from({ length: 1 + rnd(14) }, () => rnd(6))
    if (oracle(nums) === Infinity) continue
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
    checked++
  }
  assert.ok(checked > 100, `only ${checked} reachable cases were generated`)
})

test('official examples and boundary cases agree with the oracle', () => {
  const cases = [[2, 3, 1, 1, 4], [2, 3, 0, 1, 4], [0], [1], [1, 1, 1, 1, 1, 1], [7, 0, 0, 0, 0, 0], [3, 1, 2, 1, 4, 1, 0, 2, 1, 0], [1000, 0]]
  for (const nums of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
})

test('rejects inputs outside the official constraints and unreachable ends', () => {
  assert.throws(() => parseInput('[]'), /1 to 10000/)
  assert.throws(() => parseInput('[1,-1]'), /0 to 1000/)
  assert.throws(() => parseInput('[1001]'), /0 to 1000/)
  assert.throws(() => parseInput('[0,1]'), /reachable/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('the visual limit is reported as a visual limit', () => {
  const long = Array(VISUAL_LIMIT + 1).fill(1)
  assert.throws(() => buildTrace(long), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[0], [2, 3, 1, 1, 4], [7, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.jumps, run.result)
    // Frames carry plain numbers, so an earlier frame never shows a later jump count.
    run.frames.forEach(frame => assert.ok(frame.jumps <= run.result, JSON.stringify(frame)))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 3, 1, 1, 4]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the random reachable cases', () => {
  const cases = []
  for (let a = 0; a <= 4; a++) for (let b = 0; b <= 4; b++) for (let c = 0; c <= 4; c++) {
    const nums = [a, b, c, 0, 1]
    if (oracle(nums) !== Infinity) cases.push(nums)
  }
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([jump(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, index) => assert.equal(results[index], oracle(nums), JSON.stringify(nums)))
})
