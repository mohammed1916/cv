import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, moveZeroesInPlace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: copy the non-zero values in order, then append as many zeroes as were removed.
function oracle(nums) {
  const kept = nums.filter(value => value !== 0)
  return [...kept, ...new Array(nums.length - kept.length).fill(0)]
}

// Small deterministic pseudo-random generator so failures reproduce.
function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('solver matches the oracle on random arrays, including zero-heavy ones', () => {
  const random = rng(283)
  for (let trial = 0; trial < 500; trial++) {
    const length = 1 + Math.floor(random() * 40)
    const nums = Array.from({ length }, () => (random() < 0.5 ? 0 : Math.floor(random() * 11) - 5))
    assert.deepEqual(moveZeroesInPlace([...nums]), oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('traced run matches the oracle and keeps the array length', () => {
  const cases = [[0, 1, 0, 3, 12], [0], [0, 0, 0, 0], [4, -2, 8, 11], [6, 3, 9, 0, 0], [0, 5, 0, -2, 7, 0, 0, 9, 3, 0], [2147483647, 0, -2147483648]]
  for (const nums of cases) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.deepEqual(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
    assert.equal(run.result.length, nums.length)
  }
})

test('parseInput enforces integer, range and length rules and names the visual limit', () => {
  assert.throws(() => parseInput('[1.5]'), /32-bit/)
  assert.throws(() => parseInput('[2147483648]'), /32-bit/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput('[]'), /at least one/)
  assert.throws(() => parseInput(JSON.stringify(new Array(65).fill(1))), /Step view limit/)
  assert.throws(() => parseInput('nope'), /JSON/)
})

test('frames name known phases and existing pseudocode lines, and each snapshot is independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[0, 1, 0, 3, 12], [0], [1, 2, 3]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).arr, run.result)
    // Each frame keeps its own copy: the first frame still shows the input.
    assert.deepEqual(run.frames[0].arr, nums)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([0, 1, 0, 2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [[0, 1, 0, 3, 12], [0], [0, 0], [4, -2, 8, 11], [6, 3, 9, 0, 0], [0, 5, 0, -2, 7, 0, 0, 9, 3, 0]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([move_zeroes(list(c)) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
