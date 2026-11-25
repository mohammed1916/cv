import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every subset of indices (bitmask) and keep those with equal gaps.
function oracle(nums) {
  const n = nums.length
  let count = 0n
  for (let mask = 0; mask < 1 << n; mask++) {
    const picked = []
    for (let k = 0; k < n; k++) if (mask & (1 << k)) picked.push(nums[k])
    if (picked.length < 3) continue
    const gap = picked[1] - picked[0]
    if (picked.every((value, index) => index === 0 || value - picked[index - 1] === gap)) count++
  }
  return count.toString()
}

// Deterministic pseudo-random arrays with small values so repeated differences occur often.
function sampleArrays(count) {
  let seed = 20260446
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  return Array.from({ length: count }, () => {
    const length = 1 + Math.floor(next() * 8)
    return Array.from({ length }, () => Math.floor(next() * 13) - 6)
  })
}

test('random arrays up to eight entries match the subset oracle', () => {
  for (const nums of sampleArrays(300)) {
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('representative authored inputs match the oracle', () => {
  const inputs = [[2, 5, 8, 11, 14, 17, 20], [6, 6, 6, 6, 6], [1, 2, 4, 8], [15, 11, 7, 3, -1], [4, 9]]
  for (const nums of inputs) {
    assert.equal(buildTrace(nums).result, oracle(nums))
  }
})

test('rejects malformed input and official constraint violations', () => {
  assert.throws(() => parseInput('[]'), /1 to 1000/)
  assert.throws(() => parseInput('[1.5]'), /32-bit/)
  assert.throws(() => parseInput('[2147483648]'), /32-bit/)
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('not json'), /JSON/)
})

test('frames name known phases and existing pseudocode lines, and each snapshot is independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([2, 4, 6, 8, 10]))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).ans, run.result)
  const before = JSON.stringify(run.frames[2].dp)
  run.frames[run.frames.length - 1].dp[0].push(['x', '1'])
  assert.equal(JSON.stringify(run.frames[2].dp), before)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 3, 5, 7]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = sampleArrays(60).concat([[2, 4, 6, 8, 10], [7, 7, 7, 7, 7, 7, 7]])
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([str(number_of_arithmetic_slices(c)) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
