import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every contiguous subarray and add up its numbers directly.
function oracle(nums, k) {
  let total = 0
  for (let start = 0; start < nums.length; start++) {
    let sum = 0
    for (let end = start; end < nums.length; end++) {
      sum += nums[end]
      if (sum === k) total++
    }
  }
  return total
}

// Deterministic pseudo-random generator so the test set is stable across runs.
function makeRandom(seed) {
  let state = seed
  return n => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % n
  }
}

test('authored walkthrough presets match the independent oracle', () => {
  const presets = [
    { nums: [4, -2, 3, -5, 2, 4, -1, 1, -2, 3], k: 4 },
    { nums: [0, 0, 0, 0], k: 0 },
    { nums: [-3, 1, -2, 4, -4], k: -4 },
    { nums: [2, 4, 6], k: 5 },
    { nums: [9], k: 9 },
  ]
  for (const preset of presets) {
    const { nums, k } = parseInput(JSON.stringify(preset))
    assert.equal(buildTrace({ nums, k }).result, oracle(nums, k), JSON.stringify(preset))
  }
})

test('random arrays with negative values match the independent oracle', () => {
  const rand = makeRandom(560)
  for (let trial = 0; trial < 400; trial++) {
    const length = 1 + rand(12)
    const nums = Array.from({ length }, () => rand(11) - 5)
    const k = rand(13) - 6
    const parsed = parseInput(JSON.stringify({ nums, k }))
    assert.equal(buildTrace(parsed).result, oracle(nums, k), `nums=${JSON.stringify(nums)} k=${k}`)
  }
})

test('rejects malformed or out-of-scope inputs with a clear message', () => {
  assert.throws(() => parseInput('[1,2]'), /"nums" array/)
  assert.throws(() => parseInput('{"nums":[1,2.5],"k":1}'), /integer/)
  assert.throws(() => parseInput('{"nums":[1001],"k":1}'), /-1000 to 1000/)
  assert.throws(() => parseInput('{"nums":[],"k":1}'), /between 1 and/)
  assert.throws(() => parseInput('{"nums":[1],"k":1.5}'), /k must be an integer/)
  assert.throws(() => parseInput(JSON.stringify({ nums: new Array(201).fill(1), k: 2 })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the count', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"nums":[1,1,1],"k":2}')))
  const last = run.frames.at(-1)
  assert.equal(last.phase, 'done')
  assert.equal(last.result, run.result)
  assert.equal(run.result, 2)
  // Snapshots are independent: the store-frame map is a fresh copy, not shared with later frames.
  const stores = run.frames.filter(frame => frame.phase === 'store')
  assert.notEqual(stores[0].seen, stores[1].seen)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"nums":[3,-1,2],"k":2}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random arrays', () => {
  const rand = makeRandom(7)
  const cases = [
    { nums: [4, -2, 3, -5, 2, 4, -1, 1, -2, 3], k: 4 },
    { nums: [0, 0, 0, 0], k: 0 },
    { nums: [-3, 1, -2, 4, -4], k: -4 },
    { nums: [2, 4, 6], k: 5 },
  ]
  for (let trial = 0; trial < 80; trial++) {
    const nums = Array.from({ length: 1 + rand(10) }, () => rand(11) - 5)
    cases.push({ nums, k: rand(9) - 4 })
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([subarray_sum(c["nums"], c["k"]) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.nums, c.k), JSON.stringify(c)))
})
