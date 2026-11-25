import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a per-day state machine (holding / not holding, transactions used so far).
// It shares no recurrence with the solver's dp table.
function oracle(k, prices) {
  const cash = new Array(k + 1).fill(0)
  const hold = new Array(k + 1).fill(-Infinity)
  for (const price of prices) {
    const nextHold = hold.map((value, j) => (j >= 1 ? Math.max(value, cash[j - 1] - price) : value))
    const nextCash = cash.map((value, j) => Math.max(value, hold[j] + price))
    hold.splice(0, hold.length, ...nextHold)
    cash.splice(0, cash.length, ...nextCash)
  }
  return Math.max(...cash)
}

// Small deterministic pseudo-random generator so failures are reproducible.
function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('matches the state-machine oracle on exhaustive small cases and seeded random cases', () => {
  for (let k = 0; k <= 3; k++) {
    for (let n = 1; n <= 5; n++) {
      const total = 10 ** n
      for (let code = 0; code < total; code++) {
        const prices = String(code).padStart(n, '0').split('').map(Number)
        const run = buildTrace(parseInput(JSON.stringify({ k, prices })))
        assert.equal(run.result, oracle(k, prices), `k=${k} prices=${prices}`)
      }
    }
  }
  const random = rng(188)
  for (let trial = 0; trial < 300; trial++) {
    const k = Math.floor(random() * 6)
    const n = 1 + Math.floor(random() * 14)
    const prices = Array.from({ length: n }, () => Math.floor(random() * 30))
    const run = buildTrace(parseInput(JSON.stringify({ k, prices })))
    assert.equal(run.result, oracle(k, prices), `k=${k} prices=${prices}`)
  }
})

test('greedy shortcut and DP agree on the boundary k = floor(n / 2)', () => {
  const prices = [5, 1, 4, 2, 9, 3, 8]
  const floorHalf = Math.floor(prices.length / 2)
  for (const k of [floorHalf - 1, floorHalf, floorHalf + 1]) {
    const run = buildTrace(parseInput(JSON.stringify({ k, prices })))
    assert.equal(run.result, oracle(k, prices), `k=${k}`)
  }
  assert.equal(buildTrace({ k: floorHalf, prices }).frames.some(f => f.mode === 'greedy'), true)
})

test('rejects inputs outside the official limits and the visual limit', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('{"k":101,"prices":[1,2]}'), /0 to 100/)
  assert.throws(() => parseInput('{"k":-1,"prices":[1,2]}'), /0 to 100/)
  assert.throws(() => parseInput('{"k":1,"prices":[]}'), /non-empty/)
  assert.throws(() => parseInput('{"k":1,"prices":[1001]}'), /0 to 1000/)
  assert.throws(() => parseInput(JSON.stringify({ k: 1, prices: new Array(65).fill(1) })), /visual limit/)
})

test('frames use known phases, existing pseudocode lines, and snapshot rows that never change later', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const examples = [
    { k: 2, prices: [12, 7, 15, 4, 11, 18, 3, 9, 16, 8] },
    { k: 8, prices: [9, 3, 7, 2, 11, 4, 13] },
    { k: 0, prices: [4, 9, 2, 12] },
    { k: 3, prices: [16, 12, 8, 3] },
    { k: 1, prices: [7] },
  ]
  for (const example of examples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(example))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, oracle(example.k, example.prices))
    const snapshot = JSON.stringify(run.frames.map(f => f.doneRows))
    // Re-running the trace must give identical snapshots, so no frame aliases a later table.
    assert.equal(JSON.stringify(buildTrace(parseInput(JSON.stringify(example))).frames.map(f => f.doneRows)), snapshot)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"k":2,"prices":[3,2,6,5,0,3]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const cases = [
    { k: 2, prices: [3, 2, 6, 5, 0, 3] },
    { k: 2, prices: [12, 7, 15, 4, 11, 18, 3, 9, 16, 8] },
    { k: 8, prices: [9, 3, 7, 2, 11, 4, 13] },
    { k: 0, prices: [4, 9, 2, 12] },
    { k: 1, prices: [7] },
    { k: 5, prices: [1, 2, 3, 4, 5, 4, 3, 2, 1] },
  ]
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([maxProfit(c['k'], c['prices']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.k, c.prices), `k=${c.k} prices=${c.prices}`))
})
