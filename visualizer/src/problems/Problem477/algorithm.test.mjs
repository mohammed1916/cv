import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: compare every pair of numbers and count the differing bits of their XOR.
function oracle(nums) {
  let total = 0
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      let x = nums[i] ^ nums[j]
      while (x) {
        total += x & 1
        x >>>= 1
      }
    }
  }
  return total
}

// Deterministic generator for the random arrays below.
function lcg(seed) {
  let state = seed
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

test('matches the pairwise oracle on presets and seeded random arrays', () => {
  const presets = [[3, 10, 21, 36, 57, 82, 127], [19, 19, 19, 19], [0, 31], [47]]
  for (const nums of presets) assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums))
  const random = lcg(477)
  for (let round = 0; round < 200; round++) {
    const size = 1 + Math.floor(random() * 25)
    const nums = Array.from({ length: size }, () => Math.floor(random() * 1e9 + 1) % 1000000001)
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), `nums=${nums}`)
  }
})

test('handles the boundary values 0 and 10^9 without losing bits', () => {
  assert.equal(buildTrace([0, 1e9]).result, oracle([0, 1e9]))
  assert.equal(buildTrace([1, 2, 4, 1e9]).result, oracle([1, 2, 4, 1e9]))
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('[]'), /between 1 and 10\^4/)
  assert.throws(() => parseInput(JSON.stringify(new Array(10001).fill(0))), /between 1 and 10\^4/)
  assert.throws(() => parseInput('[1000000001]'), /0 to 10\^9/)
  assert.throws(() => parseInput('[-1]'), /0 to 10\^9/)
  assert.throws(() => parseInput('[1.5]'), /0 to 10\^9/)
  assert.throws(() => parseInput('{"nums":[1]}'), /must be an array/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[4, 14, 2], [0, 31], [47]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.total, run.result)
    // Every column frame records the ones and zeros of that column only.
    for (const frame of run.frames.filter(frame => frame.phase === 'count')) {
      assert.equal(frame.ones + frame.zeros, nums.length)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([4, 14, 2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [[3, 10, 21, 36, 57, 82, 127], [19, 19, 19, 19], [0, 31], [47], [4, 14, 2], [0, 1e9], [1, 2, 4, 8, 1e9]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([total_hamming_distance(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), `nums=${nums}`))
})
