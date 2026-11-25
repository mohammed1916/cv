import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every pair of positions. A single number paired with itself gives 0.
function oracle(nums) {
  let best = 0
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) best = Math.max(best, nums[i] ^ nums[j])
  }
  return best
}

// Deterministic pseudo-random generator so failures are reproducible.
function generator(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

test('random arrays of small and large values match the all-pairs oracle', () => {
  const random = generator(421)
  for (let trial = 0; trial < 400; trial++) {
    const length = 1 + Math.floor(random() * 9)
    const limit = trial % 2 === 0 ? 64 : 2 ** 31
    const nums = Array.from({ length }, () => Math.floor(random() * limit))
    assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
  }
})

test('authored presets and boundary values match the oracle', () => {
  const cases = [
    [3, 10, 21, 36, 57, 82, 127],
    [19, 19, 19, 19],
    [0, 31],
    [47],
    [0],
    [2 ** 31 - 1, 0],
    [2 ** 31 - 1, 2 ** 30],
  ]
  for (const nums of cases) assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
})

test('the witness pair of the final kept bit XORs to a value with the same highest bit as the result', () => {
  const nums = [3, 10, 21, 36, 57, 82, 127]
  const run = buildTrace(nums)
  const kept = run.frames.filter(frame => frame.phase === 'keep')
  assert.ok(kept.length > 0)
  for (const frame of kept) {
    assert.ok(nums.includes(frame.witness.a) && nums.includes(frame.witness.b))
    // The witness pair's XOR has the decided bit set, so the kept bit is real.
    assert.equal(((frame.witness.a ^ frame.witness.b) >> frame.bit) & 1, 1)
  }
  assert.equal(run.result, kept.reduce((best, frame) => frame.candidate, 0))
})

test('rejects malformed arrays and out-of-range values', () => {
  assert.throws(() => parseInput('[]'), /between 1 and 200000/)
  assert.throws(() => parseInput('[-1]'), /0 to 2\^31 - 1/)
  assert.throws(() => parseInput(`[${2 ** 31}]`), /0 to 2\^31 - 1/)
  assert.throws(() => parseInput('[1.5]'), /0 to 2\^31 - 1/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and the result is the last frame', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[47], [19, 19, 19, 19], [3, 10, 21, 36, 57, 82, 127]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([5, 9]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const random = generator(7)
  const inputs = [[47], [0, 31], [19, 19, 19, 19], [3, 10, 21, 36, 57, 82, 127], [2 ** 31 - 1, 0]]
  for (let trial = 0; trial < 60; trial++) {
    inputs.push(Array.from({ length: 1 + Math.floor(random() * 8) }, () => Math.floor(random() * 2 ** 31)))
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([max_xor(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), JSON.stringify(nums)))
})
