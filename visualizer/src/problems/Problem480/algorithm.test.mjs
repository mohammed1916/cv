import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, VISUAL_LIMIT, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort each window and read the middle value(s).
function oracle(nums, k) {
  const medians = []
  for (let start = 0; start + k <= nums.length; start++) {
    const window = nums.slice(start, start + k).sort((a, b) => a - b)
    medians.push(k % 2 === 1 ? window[(k - 1) / 2] : (window[k / 2 - 1] + window[k / 2]) / 2)
  }
  return medians
}

// Deterministic generator for the random cases.
function lcg(seed) {
  let state = seed
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

const PRESETS = [
  { nums: [8, -3, 12, 5, 5, -7, 14, 2, 9, -1, 6], k: 4 },
  { nums: [4, -2, 9, 3], k: 1 },
  { nums: [7, 1, 8, 2, 6], k: 5 },
  { nums: [6, 6, 6, 6, 6], k: 3 },
  { nums: [12, 9, 6, 3, 0], k: 2 },
]

test('medians match the sorted-window oracle on presets', () => {
  for (const { nums, k } of PRESETS) {
    assert.deepEqual(buildTrace({ nums, k }).result, oracle(nums, k), `nums=${nums} k=${k}`)
  }
})

test('medians match the oracle on seeded random arrays with many duplicates and 32-bit extremes', () => {
  const random = lcg(480)
  const pools = [
    () => Math.floor(random() * 7) - 3,
    () => Math.floor(random() * 2 ** 32) - 2 ** 31,
    () => (random() < 0.1 ? 2 ** 31 - 1 : random() < 0.1 ? -(2 ** 31) : Math.floor(random() * 20)),
  ]
  for (let round = 0; round < 300; round++) {
    const pick = pools[round % pools.length]
    const size = 1 + Math.floor(random() * 30)
    const nums = Array.from({ length: size }, pick)
    const k = 1 + Math.floor(random() * size)
    assert.deepEqual(buildTrace({ nums, k }).result, oracle(nums, k), `round=${round} nums=${nums} k=${k}`)
  }
})

test('the solver stays correct beyond the visual limit of the walkthrough', () => {
  const random = lcg(481)
  const nums = Array.from({ length: 200 }, () => Math.floor(random() * 1000) - 500)
  for (const k of [1, 2, 7, 100, 200]) {
    assert.deepEqual(buildTrace({ nums, k }).result, oracle(nums, k), `k=${k}`)
  }
})

test('rejects malformed input, out-of-range k and values, and sizes above the visual limit', () => {
  assert.throws(() => parseInput('[1,2,3]'), /JSON object/)
  assert.throws(() => parseInput('not json'), /JSON object/)
  assert.throws(() => parseInput('{"nums":[1,2],"k":0}'), /1 <= k/)
  assert.throws(() => parseInput('{"nums":[1,2],"k":3}'), /1 <= k/)
  assert.throws(() => parseInput('{"nums":[2147483648],"k":1}'), /32-bit/)
  assert.throws(() => parseInput('{"nums":[1.5],"k":1}'), /32-bit/)
  assert.throws(() => parseInput(`{"nums":[${new Array(VISUAL_LIMIT + 1).fill(1)}],"k":1}`), /visual limit/)
  assert.deepEqual(parseInput('{"nums":[-2147483648,2147483647],"k":2}').nums, [-2147483648, 2147483647])
})

test('frames name known phases and existing pseudocode lines, and every window gets one median', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { nums, k } of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ nums, k }))
    const medianFrames = run.frames.filter(frame => frame.phase === 'median')
    assert.equal(medianFrames.length, nums.length - k + 1)
    assert.equal(run.frames.at(-1).phase, 'done')
    // After rebalancing, small holds the ceiling of half of the live values.
    for (const frame of run.frames) {
      assert.ok(frame.smallSize >= 0 && frame.largeSize >= 0, 'sizes are never negative')
      if (frame.phase !== 'rebalance' && frame.phase !== 'median') continue
      const live = frame.smallSize + frame.largeSize
      assert.equal(frame.smallSize, Math.floor((live + 1) / 2), `frame ${frame.phase} i=${frame.i}`)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: PRESETS[0].nums, k: PRESETS[0].k }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python two-heap solution agrees with the oracle on presets and seeded random arrays', () => {
  const random = lcg(482)
  const cases = [...PRESETS]
  for (let round = 0; round < 60; round++) {
    const size = 1 + Math.floor(random() * 15)
    const nums = Array.from({ length: size }, () => Math.floor(random() * 9) - 4)
    cases.push({ nums, k: 1 + Math.floor(random() * size) })
  }
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([median_sliding_window(c['nums'], c['k']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((entry, index) => assert.deepEqual(results[index], oracle(entry.nums, entry.k), `nums=${entry.nums} k=${entry.k}`))
})
