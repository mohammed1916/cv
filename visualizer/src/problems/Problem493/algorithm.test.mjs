import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every pair of positions directly.
function oracle(nums) {
  let total = 0
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] > 2 * nums[j]) total++
    }
  }
  return total
}

// Deterministic pseudo-random arrays so failures are reproducible.
function seededArrays(seed, count, maxLength, low, high) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
  const out = []
  for (let k = 0; k < count; k++) {
    const length = 1 + Math.floor(next() * maxLength)
    out.push(Array.from({ length }, () => low + Math.floor(next() * (high - low + 1))))
  }
  return out
}

test('trace result matches the brute-force oracle on the authored presets', () => {
  const presets = [
    [19, 4, 12, 2, 25, 7, 1, 16, 3],
    [2, 4, 7, 11, 18],
    [-2, -8, -3, -12, -5],
    [-4, -4, -4, -4],
    [9],
  ]
  for (const nums of presets) {
    assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
  }
})

test('random small arrays agree with the oracle, including negatives and equal values', () => {
  for (const nums of seededArrays(7, 300, VISUAL_LIMIT, -20, 20)) {
    assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
  }
})

test('parser accepts JSON integer arrays and rejects invalid input', () => {
  assert.deepEqual(parseInput('[1, 3,2]'), [1, 3, 2])
  assert.throws(() => parseInput('[]'), /between 1 and 50,000/)
  assert.throws(() => parseInput('[1.5]'), /integers/)
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('[2147483648]'), /32-bit/)
  assert.throws(() => buildTrace(Array.from({ length: VISUAL_LIMIT + 1 }, (_, i) => i)), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[9], [2, 4, 7, 11, 18], [19, 4, 12, 2, 25, 7, 1, 16, 3]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.count, run.result)
    // Each frame carries its own copy of the array, so earlier frames are not mutated later.
    const first = run.frames[0].arr
    assert.deepEqual(first, nums)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([5, 1, 9, 2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and larger random arrays', () => {
  const inputs = [
    [19, 4, 12, 2, 25, 7, 1, 16, 3],
    [2, 4, 7, 11, 18],
    [-2, -8, -3, -12, -5],
    [-4, -4, -4, -4],
    [9],
    ...seededArrays(11, 40, 120, -1000, 1000),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([reverse_pairs(list(a)) for a in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), JSON.stringify(nums).slice(0, 80)))
})
