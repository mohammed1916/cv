import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every subset of houses, keep only subsets with no two neighbours on the circle,
// and take the largest total. Exponential, so it is used only for short arrays.
function oracle(nums) {
  const n = nums.length
  if (n === 1) return nums[0]
  let best = 0
  for (let mask = 0; mask < 1 << n; mask++) {
    let total = 0
    let valid = true
    for (let i = 0; i < n && valid; i++) {
      if (!(mask & (1 << i))) continue
      total += nums[i]
      if (mask & (1 << ((i + 1) % n))) valid = false
    }
    if (valid) best = Math.max(best, total)
  }
  return best
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('random short arrays match the subset oracle', () => {
  const random = seeded(213)
  for (let trial = 0; trial < 400; trial++) {
    const length = 1 + Math.floor(random() * 9)
    const nums = Array.from({ length }, () => Math.floor(random() * 30))
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(run.result, oracle(nums), JSON.stringify(nums))
  }
})

test('documented boundary cases: one house, two houses, equal values and zeros', () => {
  assert.equal(buildTrace([17]).result, 17)
  assert.equal(buildTrace([8, 19]).result, 19)
  assert.equal(buildTrace([5, 5, 5, 5, 5]).result, 10)
  assert.equal(buildTrace([0, 0, 0, 0]).result, 0)
  assert.equal(buildTrace([2, 3, 2]).result, 3)
})

test('parseInput accepts a JSON array and rejects invalid values', () => {
  assert.deepEqual(parseInput('[2, 3, 2]'), [2, 3, 2])
  assert.throws(() => parseInput('2, 3, 2'), /JSON array/)
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput('[]'), /at least one house/)
  assert.throws(() => parseInput('[1.5]'), /integer from 0 to 1000/)
  assert.throws(() => parseInput('[-1]'), /integer from 0 to 1000/)
  assert.throws(() => parseInput('[1001]'), /integer from 0 to 1000/)
  assert.throws(() => parseInput(JSON.stringify(Array(101).fill(1))), /at most 100/)
})

test('frames name known phases and existing pseudocode lines, and every pass table is a snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[6, 13, 4, 9, 18, 3, 12, 7, 15], [17], [5, 5, 5, 5, 5]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    const filled = run.frames.map(frame => frame.dp1.filter(value => value !== null).length + frame.dp2.filter(value => value !== null).length)
    for (let index = 1; index < filled.length; index++) assert.ok(filled[index] >= filled[index - 1], 'tables only fill in')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 2, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle and with the trace on representative inputs', () => {
  const cases = [[6, 13, 4, 9, 18, 3, 12, 7, 15], [17], [8, 19], [5, 5, 5, 5, 5], [0, 0, 0, 0], [2, 3, 2], [1, 2, 3, 1]]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([rob(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, index) => {
    assert.equal(results[index], buildTrace(nums).result, `trace case ${index}`)
    if (nums.length <= 9) assert.equal(results[index], oracle(nums), `oracle case ${index}`)
  })
})
