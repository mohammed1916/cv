import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every set of non-adjacent houses (exponential, small inputs only).
function oracle(nums) {
  let best = 0
  const n = nums.length
  for (let mask = 0; mask < 1 << n; mask++) {
    let ok = true
    let sum = 0
    for (let i = 0; i < n; i++) {
      if (!(mask & (1 << i))) continue
      if (i > 0 && mask & (1 << (i - 1))) { ok = false; break }
      sum += nums[i]
    }
    if (ok) best = Math.max(best, sum)
  }
  return best
}

function pseudoRandomArrays(count, length, seed) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state }
  return Array.from({ length: count }, () => Array.from({ length }, () => next() % 401))
}

test('DP result matches the subset oracle on small random and fixed arrays', () => {
  const fixed = [[17], [8, 19], [5, 5, 5, 5, 5], [0, 0, 0, 0], [6, 13, 4, 9, 18, 3, 12, 7, 15], [2, 7, 9, 3, 1]]
  for (const nums of [...fixed, ...pseudoRandomArrays(60, 10, 7)]) {
    assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
  }
})

test('parseInput enforces the official array size and value range', () => {
  assert.deepEqual(parseInput('[2, 7, 9]'), [2, 7, 9])
  assert.throws(() => parseInput('[]'), /between 1 and 100/)
  assert.throws(() => parseInput('[401]'), /0 to 400/)
  assert.throws(() => parseInput('[-1]'), /0 to 400/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput('[1,'), /JSON/)
})

test('frames name known phases and pseudocode lines, and the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[2, 7, 9, 3, 1], [0, 0, 0, 0], [17]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).prev1, run.result)
  }
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace([2, 7, 9]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[2, 7, 9, 3, 1], [17], [8, 19], [5, 5, 5, 5, 5], [0, 0, 0, 0], ...pseudoRandomArrays(20, 8, 3)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([rob(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
