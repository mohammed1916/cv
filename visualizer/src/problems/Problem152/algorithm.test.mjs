import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every contiguous subarray and multiply it out.
function oracle(nums) {
  let best = -Infinity
  for (let i = 0; i < nums.length; i++) {
    let product = 1
    for (let j = i; j < nums.length; j++) {
      product *= nums[j]
      best = Math.max(best, product)
    }
  }
  return best + 0
}

test('hand-checked arrays match the oracle', () => {
  const cases = [[[2, 3, -2, 4], 6], [[-2, 0, -1], 0], [[-2], -2], [[-2, 3, -4], 24], [[-1, -1], 1]]
  for (const [nums, expected] of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, expected, JSON.stringify(nums))
    assert.equal(oracle(nums), expected)
  }
})

test('seeded random arrays match the oracle', () => {
  let seed = 3
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 500; t++) {
    const nums = Array.from({ length: 1 + rnd(12) }, () => rnd(21) - 10)
    assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
  }
})

test('frames use known phases and mapped pseudocode lines, and finish with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[5], [2, -3, 4], [-2, 3, -4, 0, 5]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.result, oracle(nums))
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('rejects malformed input and official value violations', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[1, 11]'), /-10 to 10/)
  assert.throws(() => parseInput('[1.5]'), /-10 to 10/)
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array(41).fill(1))), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[2, 3, -2, 4], [-2, 0, -1], [-2], [-2, 3, -4], [0, -2, 0, 3], [10, -10, 10, -10, 10], [-1, -1]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([max_product(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
