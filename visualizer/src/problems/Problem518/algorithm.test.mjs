import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: recursion over coin indices. Each coin is either skipped from here on,
// or used once more while the remaining amount is unchanged. This counts multisets of coins,
// a different formulation from the forward table.
function oracle(amount, coins) {
  const memo = new Map()
  const count = (index, remaining) => {
    if (remaining === 0) return 1
    if (index === coins.length || remaining < 0) return 0
    const key = `${index}:${remaining}`
    if (memo.has(key)) return memo.get(key)
    const value = count(index + 1, remaining) + count(index, remaining - coins[index])
    memo.set(key, value)
    return value
  }
  return count(0, amount)
}

test('hand-checked cases match the oracle, including amount zero and no combination', () => {
  const cases = [
    [{ amount: 5, coins: [1, 2, 5] }, 4],
    [{ amount: 3, coins: [2] }, 0],
    [{ amount: 10, coins: [10] }, 1],
    [{ amount: 0, coins: [3, 8] }, 1],
    [{ amount: 24, coins: [2, 3, 7] }, 11],
  ]
  for (const [input, expected] of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, expected, JSON.stringify(input))
    assert.equal(oracle(input.amount, input.coins), expected, `oracle ${JSON.stringify(input)}`)
  }
})

test('every amount up to 30 with several coin sets matches the oracle', () => {
  const coinSets = [[1], [2, 3], [1, 2, 5], [3, 4, 7], [2, 5, 9, 11], [4, 6, 8]]
  for (const coins of coinSets) {
    for (let amount = 0; amount <= 30; amount++) {
      const run = buildTrace(parseInput(JSON.stringify({ amount, coins })))
      assert.equal(run.result, oracle(amount, coins), `amount=${amount} coins=${coins}`)
    }
  }
})

test('rejects bad shapes, duplicate coins and inputs beyond the visual limit', () => {
  assert.throws(() => parseInput('not json'), /Enter JSON/)
  assert.throws(() => parseInput('{"amount":-1,"coins":[1]}'), /non-negative/)
  assert.throws(() => parseInput('{"amount":5,"coins":[]}'), /non-empty/)
  assert.throws(() => parseInput('{"amount":5,"coins":[2,2]}'), /distinct/)
  assert.throws(() => parseInput('{"amount":5,"coins":[0]}'), /positive/)
  assert.throws(() => parseInput('{"amount":41,"coins":[1]}'), /Visual limit/)
  assert.throws(() => parseInput('{"amount":5,"coins":[1,2,3,4,5,6,7,8,9]}'), /Visual limit/)
})

test('frames name known phases and pseudocode lines; the final frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ amount: 5, coins: [1, 2, 5] }, { amount: 0, coins: [3, 8] }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.dp[input.amount], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ amount: 5, coins: [1, 2, 5] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [
    { amount: 5, coins: [1, 2, 5] }, { amount: 3, coins: [2] }, { amount: 10, coins: [10] },
    { amount: 0, coins: [3, 8] }, { amount: 24, coins: [2, 3, 7] }, { amount: 13, coins: [4, 6] },
    { amount: 11, coins: [11, 17] }, { amount: 30, coins: [4, 6, 8] },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([change(c["amount"], c["coins"]) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((input, index) => {
    assert.equal(results[index], oracle(input.amount, input.coins), JSON.stringify(input))
  })
})
