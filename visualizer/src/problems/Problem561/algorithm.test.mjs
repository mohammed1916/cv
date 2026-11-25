import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every way to split the values into pairs and keep the best sum of minimums.
function oracle(values) {
  if (values.length === 0) return 0
  const [first, ...rest] = values
  let best = -Infinity
  rest.forEach((partner, index) => {
    const remaining = rest.filter((_, other) => other !== index)
    best = Math.max(best, Math.min(first, partner) + oracle(remaining))
  })
  return best
}

// Deterministic pseudo-random generator so the test set is stable across runs.
function makeRandom(seed) {
  let state = seed
  return n => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % n
  }
}

test('authored walkthrough presets match the pairing oracle', () => {
  const presets = [
    [12, 3, 19, 5, 8, 14, 2, 17, 6, 11],
    [-9, -3, -7, -1],
    [6, 6, 6, 6],
    [4, 13],
  ]
  for (const nums of presets) {
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
})

test('random even-length arrays match the pairing oracle', () => {
  const rand = makeRandom(561)
  for (let trial = 0; trial < 300; trial++) {
    const nums = Array.from({ length: 2 * (1 + rand(4)) }, () => rand(41) - 20)
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
})

test('rejects odd lengths, non-integers, and out-of-range values', () => {
  assert.throws(() => parseInput('[1,2,3]'), /must be even/)
  assert.throws(() => parseInput('[1]'), /between 2 and/)
  assert.throws(() => parseInput('[1,2.5]'), /integer/)
  assert.throws(() => parseInput('[10001,1]'), /-10000 to 10000/)
  assert.throws(() => parseInput('{"nums":[1,2]}'), /must be an array/)
  assert.throws(() => parseInput(JSON.stringify(new Array(102).fill(1))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the total', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[1,4,3,2]')))
  assert.equal(run.result, 4)
  const last = run.frames.at(-1)
  assert.equal(last.phase, 'done')
  assert.equal(last.result, 4)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[5,1,8,2]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random arrays', () => {
  const rand = makeRandom(11)
  const cases = [[1, 4, 3, 2], [-9, -3, -7, -1], [6, 6, 6, 6], [4, 13]]
  for (let trial = 0; trial < 80; trial++) {
    cases.push(Array.from({ length: 2 * (1 + rand(4)) }, () => rand(41) - 20))
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([array_pair_sum(c) for c in json.loads(sys.argv[1])]))`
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
