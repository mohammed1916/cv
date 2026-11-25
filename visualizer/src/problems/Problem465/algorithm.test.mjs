import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, MAX_TRANSACTIONS, VISUAL_LIMIT_BALANCES } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the net balances are split into the largest number of disjoint zero-sum groups.
// Settling a group of k people takes k - 1 transfers, so the answer is (non-zero people) - (groups).
// This subset DP shares no code with the depth-first search in the solver.
function oracle(transactions) {
  const balance = new Map()
  for (const [from, to, amount] of transactions) {
    balance.set(from, (balance.get(from) ?? 0) - amount)
    balance.set(to, (balance.get(to) ?? 0) + amount)
  }
  const values = [...balance.values()].filter(value => value !== 0)
  const n = values.length
  if (n === 0) return 0
  const sums = new Array(1 << n).fill(0)
  for (let mask = 1; mask < 1 << n; mask++) {
    const low = mask & -mask
    const index = 31 - Math.clz32(low)
    sums[mask] = sums[mask ^ low] + values[index]
  }
  const groups = new Map([[0, 0]])
  const maxGroups = mask => {
    if (groups.has(mask)) return groups.get(mask)
    const low = mask & -mask
    let bestCount = -Infinity
    for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
      if (!(sub & low) || sums[sub] !== 0) continue
      bestCount = Math.max(bestCount, 1 + maxGroups(mask ^ sub))
    }
    groups.set(mask, bestCount)
    return bestCount
  }
  return n - maxGroups((1 << n) - 1)
}

const presets = [
  [[0, 1, 12], [2, 0, 7], [1, 3, 5], [3, 2, 9], [4, 1, 6]],
  [[0, 1, 8], [1, 0, 8]],
  [[2, 5, 17]],
  [[0, 3, 4], [1, 3, 7], [2, 3, 9]],
]

let seed = 465
const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed }
const sampled = []
while (sampled.length < 200) {
  const count = 1 + (next() % MAX_TRANSACTIONS)
  const transactions = []
  for (let i = 0; i < count; i++) {
    const from = next() % 6
    let to = next() % 6
    if (to === from) to = (to + 1) % 6
    transactions.push([from, to, 1 + (next() % 20)])
  }
  // Persons 0 to 5 keep the subset oracle fast; the trace is only run where it stays within the visual limit.
  sampled.push(transactions)
}

test('trace result matches the zero-sum partition oracle on presets and random transaction lists', () => {
  for (const transactions of [...presets, ...sampled]) {
    const run = buildTrace(transactions)
    assert.equal(run.result, oracle(transactions), `transactions=${JSON.stringify(transactions)}`)
  }
})

test('the visual limit is labelled for more than 8 non-zero balances', () => {
  const tenBalances = [[0, 1, 1], [2, 3, 1], [4, 5, 1], [6, 7, 1], [8, 9, 1]]
  assert.throws(() => buildTrace(tenBalances), /Visual limit/)
  assert.ok(VISUAL_LIMIT_BALANCES === 8)
})

test('rejects malformed input, self-payments, non-positive amounts and too many transactions', () => {
  assert.throws(() => parseInput('not json'), /JSON triples/)
  assert.throws(() => parseInput('[[0,1]]'), /three integers/)
  assert.throws(() => parseInput('[[2,2,5]]'), /pay themselves/)
  assert.throws(() => parseInput('[[0,1,0]]'), /positive/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: MAX_TRANSACTIONS + 1 }, () => [0, 1, 1]))), /or fewer/)
})

test('frames name known phases and existing pseudocode lines, and end on the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const transactions of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(transactions))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    assert.equal(run.result, oracle(transactions))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(presets[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('the path shown in a frame is empty again after the search finishes', () => {
  const run = buildTrace(presets[0])
  assert.deepEqual(run.frames.at(-1).path, [])
  assert.ok(run.frames.every(frame => frame.path.every(step => step.amount > 0)))
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...presets, ...sampled.slice(0, 80)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_transfers(t) for t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((transactions, index) => assert.equal(results[index], oracle(transactions), `transactions=${JSON.stringify(transactions)}`))
})
