import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Deterministic generator for consistent systems: every variable gets a positive hidden value,
// equations report exact ratios of those values, so every answer is fixed by the hidden values.
function makeRng(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

function randomCase(rng) {
  const pool = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'x1', 'y22']
  const hidden = new Map(pool.map(name => [name, 1 + Math.floor(rng() * 9)]))
  const pick = () => pool[Math.floor(rng() * pool.length)]
  const equations = []
  const values = []
  const count = 1 + Math.floor(rng() * 6)
  for (let i = 0; i < count; i++) {
    const a = pick()
    const b = pick()
    equations.push([a, b])
    values.push(hidden.get(a) / hidden.get(b))
  }
  const queries = Array.from({ length: 1 + Math.floor(rng() * 5) }, () => [pick(), pick()])
  return { hidden, equations, values, queries }
}

// Independent oracle: union-find over the equation graph. Answers are hidden[c] / hidden[d]
// when both names sit in one component; otherwise -1. Names that appear in no equation give -1.
function oracle({ hidden, equations, values, queries }) {
  const parent = new Map()
  const find = name => {
    if (!parent.has(name)) parent.set(name, name)
    return parent.get(name) === name ? name : find(parent.get(name))
  }
  equations.forEach(([a, b]) => parent.set(find(a), find(b)))
  const named = new Set(equations.flat())
  return queries.map(([c, d]) => {
    if (!named.has(c) || !named.has(d)) return -1
    if (find(c) !== find(d)) return -1
    return hidden.get(c) / hidden.get(d)
  })
}

function close(actual, expected, label) {
  assert.equal(actual.length, expected.length, label)
  actual.forEach((value, index) => {
    if (expected[index] === -1) assert.equal(value, -1, `${label} query ${index}`)
    else assert.ok(Math.abs(value - expected[index]) <= 1e-9 * Math.max(1, Math.abs(expected[index])), `${label} query ${index}: ${value} vs ${expected[index]}`)
  })
}

test('random consistent systems match the union-find oracle', () => {
  const rng = makeRng(399)
  for (let trial = 0; trial < 400; trial++) {
    const testCase = randomCase(rng)
    const input = JSON.stringify({ equations: testCase.equations, values: testCase.values, queries: testCase.queries })
    const run = buildTrace(parseInput(input))
    close(run.result, oracle(testCase), `trial ${trial}`)
  }
})

test('the documented preset-shaped chain and disconnected cases', () => {
  const chain = { equations: [['oak', 'pine'], ['pine', 'birch'], ['birch', 'cedar'], ['lake', 'sea']], values: [2, 3, 4, 5], queries: [['oak', 'cedar'], ['cedar', 'oak'], ['oak', 'oak'], ['oak', 'lake'], ['mist', 'mist']] }
  const run = buildTrace(parseInput(JSON.stringify(chain)))
  close(run.result, [24, 1 / 24, 1, -1, -1], 'chain')
  const fractional = buildTrace(parseInput(JSON.stringify({ equations: [['a', 'b'], ['b', 'c']], values: [0.5, 0.25], queries: [['a', 'c'], ['c', 'a']] })))
  close(fractional.result, [0.125, 8], 'fractional')
})

test('frames name known phases and existing pseudocode lines, and dfs_end matches the recorded answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const input = { equations: [['a', 'b'], ['b', 'c'], ['c', 'd']], values: [2, 3, 0.5], queries: [['a', 'd'], ['d', 'a'], ['a', 'z']] }
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.result, [3, 1 / 3, -1])
  for (const frame of run.frames) {
    if (frame.phase === 'dfs_end') assert.ok(frame.acc > 0)
  }
})

test('rejects inputs outside the official constraints', () => {
  const base = { equations: [['a', 'b']], values: [2], queries: [['a', 'b']] }
  assert.throws(() => parseInput('[]'), /equations, values and queries/)
  assert.throws(() => parseInput(JSON.stringify({ ...base, values: [0] })), /above 0/)
  assert.throws(() => parseInput(JSON.stringify({ ...base, equations: [['A', 'b']] })), /lowercase/)
  assert.throws(() => parseInput(JSON.stringify({ ...base, values: [] })), /one number per equation/)
  assert.throws(() => parseInput(JSON.stringify({ ...base, queries: [['a', 'b', 'c']] })), /pair of names/)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify({ equations: [['a', 'b']], values: [2], queries: [['a', 'b'], ['b', 'q']] }))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on random consistent systems', () => {
  const driver = `
import json, sys
${python}
cases = json.loads(sys.argv[1])
print(json.dumps([calc_equation(c['equations'], c['values'], c['queries']) for c in cases]))
`
  const rng = makeRng(3990)
  const cases = Array.from({ length: 60 }, () => randomCase(rng))
  const payload = cases.map(({ equations, values, queries }) => ({ equations, values, queries }))
  let out
  try {
    out = JSON.parse(execFileSync('python3', ['-c', driver, JSON.stringify(payload)], { encoding: 'utf8' }))
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  cases.forEach((testCase, index) => close(out[index], oracle(testCase), `python case ${index}`))
})
