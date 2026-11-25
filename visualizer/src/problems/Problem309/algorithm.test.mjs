import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--309.js'

// Independent oracle: try every sequence of rest/buy/sell actions, with an explicit state machine
// (free, holding, cooling). Selling puts the next day into cooling, where only resting is allowed.
// Exponential in the number of days, so use short arrays only.
function oracle(prices) {
  const n = prices.length
  let best = 0
  for (let code = 0; code < 3 ** n; code++) {
    let x = code
    let state = 'free'
    let profit = 0
    let valid = true
    for (let day = 0; day < n && valid; day++) {
      const action = x % 3 // 0 rest, 1 buy, 2 sell
      x = Math.floor(x / 3)
      if (state === 'cooling') {
        if (action !== 0) valid = false
        else state = 'free'
      } else if (state === 'free') {
        if (action === 1) {
          state = 'holding'
          profit -= prices[day]
        } else if (action === 2) valid = false
      } else if (action === 2) {
        state = 'cooling'
        profit += prices[day]
      } else if (action === 1) valid = false
    }
    if (valid) best = Math.max(best, profit)
  }
  return best
}

// Deterministic pseudo-random arrays so failures reproduce exactly.
function seededCases(count) {
  let seed = 309
  const next = max => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed % max
  }
  return Array.from({ length: count }, () => Array.from({ length: 1 + next(8) }, () => next(10)))
}

test('every preset and seeded array matches the exhaustive state-machine oracle', () => {
  const cases = [...presets.map(preset => preset.prices.length <= 8 ? preset.prices : null).filter(Boolean), ...seededCases(300)]
  for (const prices of cases) {
    const run = buildTrace(parseInput(JSON.stringify(prices)))
    assert.equal(run.result, oracle(prices), JSON.stringify(prices))
  }
})

// Second independent formulation: forward state DP with free / holding / cooling values per day.
function forwardStates(prices) {
  let free = 0
  let holding = -Infinity
  let cooling = -Infinity
  for (const price of prices) {
    const nextFree = Math.max(free, cooling)
    const nextHolding = Math.max(holding, free - price)
    const nextCooling = holding + price
    free = nextFree
    holding = nextHolding
    cooling = nextCooling
  }
  return Math.max(free, cooling)
}

test('long presets and large seeded arrays match the forward state DP', () => {
  for (const preset of presets.filter(item => item.prices.length > 8)) {
    assert.equal(buildTrace(preset.prices).result, forwardStates(preset.prices), JSON.stringify(preset.prices))
  }
  for (const prices of seededCases(200).map(array => [...array, ...array, ...array])) {
    assert.equal(buildTrace(prices).result, forwardStates(prices), JSON.stringify(prices))
  }
  assert.equal(buildTrace([1, 2, 3, 0, 2]).result, 3)
  assert.equal(buildTrace([1]).result, 0)
  assert.equal(buildTrace([5, 4, 3, 2, 1]).result, 0)
})

test('rejects malformed prices and the visual limit', () => {
  assert.throws(() => parseInput('nope'), /JSON array/)
  assert.throws(() => parseInput('[]'), /between 1 and 5000/)
  assert.throws(() => parseInput('[1, -2]'), /0 to 1000/)
  assert.throws(() => parseInput('[1.5]'), /0 to 1000/)
  assert.throws(() => parseInput(JSON.stringify(Array(201).fill(1))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const prices of [[7], [1, 2, 3, 0, 2], [3, 3, 5, 0, 0, 3, 1, 4], [1, 2, 4, 2, 5, 7, 2, 4, 9, 0]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(prices))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    run.frames.forEach(frame => assert.equal(frame.sold.length, prices.length))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([3, 3, 5, 0, 0, 3, 1, 4]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on short arrays and the presets', () => {
  const cases = [...seededCases(120), [1, 2, 3, 0, 2], [3, 3, 5, 0, 0, 3, 1, 4], [7]]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([maxProfit(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((prices, index) => assert.equal(results[index], oracle(prices), JSON.stringify(prices)))
})
