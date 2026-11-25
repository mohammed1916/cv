import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every sign mask (bit set = minus) and count the ones that hit the target.
function oracle(nums, target) {
  let ways = 0
  for (let mask = 0; mask < 2 ** nums.length; mask++) {
    let total = 0
    nums.forEach((value, index) => { total += mask & (1 << index) ? -value : value })
    if (total === target) ways++
  }
  return ways
}

function seededCases(seed, count, maxLength) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
  const cases = []
  for (let k = 0; k < count; k++) {
    const length = 1 + Math.floor(next() * maxLength)
    const nums = Array.from({ length }, () => Math.floor(next() * 6))
    const target = Math.floor(next() * 25) - 12
    cases.push({ nums, target })
  }
  return cases
}

test('authored presets match the sign-mask oracle', () => {
  const presets = [
    { nums: [2, 3, 1, 4, 2, 5, 1, 2], target: 6 },
    { nums: [0, 0, 2, 0, 3], target: 1 },
    { nums: [2, 3, 4], target: 15 },
    { nums: [2, 4, 6], target: 3 },
    { nums: [7], target: -7 },
  ]
  for (const preset of presets) {
    assert.equal(buildTrace(preset).result, oracle(preset.nums, preset.target), JSON.stringify(preset))
  }
})

test('random small cases with zeros and repeated values agree with the oracle', () => {
  for (const { nums, target } of seededCases(5, 200, VISUAL_LIMIT)) {
    assert.equal(buildTrace({ nums, target }).result, oracle(nums, target), `${JSON.stringify(nums)} ${target}`)
  }
})

test('parser enforces official constraints and reports clear errors', () => {
  assert.deepEqual(parseInput('{"nums":[1,1],"target":0}'), { nums: [1, 1], target: 0 })
  assert.throws(() => parseInput('{"nums":[],"target":0}'), /between 1 and 20/)
  assert.throws(() => parseInput('{"nums":[-1],"target":0}'), /between 0 and 1000/)
  assert.throws(() => parseInput('{"nums":[600,600],"target":0}'), /at most 1000/)
  assert.throws(() => parseInput('{"nums":[1],"target":5000}'), /-1000 to 1000/)
  assert.throws(() => buildTrace({ nums: Array(VISUAL_LIMIT + 1).fill(1), target: 0 }), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ nums: [7], target: -7 }, { nums: [2, 3, 1, 4, 2, 5, 1, 2], target: 6 }, { nums: [0, 0, 2, 0, 3], target: 1 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.count, run.result)
    assert.equal(last.hits.length, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [2, 3, 4], target: 1 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random cases', () => {
  const cases = [
    { nums: [2, 3, 1, 4, 2, 5, 1, 2], target: 6 },
    { nums: [0, 0, 2, 0, 3], target: 1 },
    { nums: [2, 3, 4], target: 15 },
    { nums: [7], target: -7 },
    ...seededCases(19, 60, 12),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_target_sum_ways(c['nums'], c['target']) for c in json.loads(sys.argv[1])]))`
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
