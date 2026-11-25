import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first search over amounts, where each coin is one edge of weight 1.
// The first time an amount is reached gives the fewest coins.
function oracle(coins, amount) {
  const dist = new Array(amount + 1).fill(-1)
  dist[0] = 0
  const queue = [0]
  for (let head = 0; head < queue.length; head += 1) {
    const x = queue[head]
    for (const coin of coins) {
      const y = x + coin
      if (y <= amount && dist[y] === -1) {
        dist[y] = dist[x] + 1
        queue.push(y)
      }
    }
  }
  return dist[amount]
}

const CASES = [
  { coins: [1, 6, 9], amount: 26 },
  { coins: [4, 10], amount: 17 },
  { coins: [3, 7], amount: 0 },
  { coins: [5, 11, 17], amount: 17 },
  { coins: [7], amount: 35 },
  { coins: [2], amount: 1 },
  { coins: [1], amount: 50 },
  { coins: [], amount: 3 },
  { coins: [2, 5], amount: 0 },
]

function randomCases(count, seed) {
  let state = seed
  const next = max => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % max
  }
  const cases = []
  for (let c = 0; c < count; c += 1) {
    const coins = Array.from({ length: 1 + next(4) }, () => 1 + next(12))
    cases.push({ coins, amount: next(31) })
  }
  return cases
}

test('the DP result matches the BFS oracle on presets and random cases', () => {
  for (const data of [...CASES, ...randomCases(200, 5)]) {
    const run = buildTrace(parseInput(JSON.stringify(data)))
    assert.equal(run.result, oracle(data.coins, data.amount), JSON.stringify(data))
  }
})

test('rejects malformed input and the visual limits', () => {
  assert.throws(() => parseInput('[]'), /coins must/)
  assert.throws(() => parseInput('{"coins":[0],"amount":3}'), /positive integers/)
  assert.throws(() => parseInput('{"coins":[1],"amount":-1}'), /non-negative/)
  assert.throws(() => parseInput('{"coins":[1],"amount":51}'), /Visual limit/)
  assert.throws(() => parseInput('{"coins":[1,2,3,4,5,6,7,8,9],"amount":3}'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const data of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(data))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"coins":[1,6,9],"amount":26}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...CASES, ...randomCases(80, 9)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([coin_change(d['coins'], d['amount']) for d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((data, index) => assert.equal(results[index], oracle(data.coins, data.amount), JSON.stringify(data)))
})
