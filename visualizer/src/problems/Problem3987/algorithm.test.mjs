import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { buildTrace, parseInput, code, python, alternatives } from './algorithm.js'
import { template } from './templates.js'

const solve = (demands, k) => buildTrace({ demands, k }).result

function checkFrames(run) {
  const lines = python.trim().split('\n').length
  for (const f of run.frames) {
    assert.ok(Number.isInteger(f.activeLine) && f.activeLine >= 1 && f.activeLine <= code.length, 'activeLine in range')
    assert.ok(Number.isInteger(f.pythonLine) && f.pythonLine >= 1 && f.pythonLine <= lines, 'pythonLine in range')
    assert.equal(typeof f.message, 'string')
  }
}

// Closed form: with S total demand, refills needed P = max(0, ceil(S / k) - 1); cost = P(P+1)/2.
function closedForm(demands, k) {
  const S = demands.reduce((a, b) => a + BigInt(b), 0n)
  const K = BigInt(k)
  const P = S <= K ? 0n : (S + K - 1n) / K - 1n
  return Number((P * (P + 1n) / 2n) % 1000000007n)
}

test('3987 authored examples', () => {
  assert.equal(solve([3, 5, 2], 4), 3)
  assert.equal(solve([10, 1], 3), 6)
  assert.equal(solve([4], 4), 0)
})

test('3987 the initial k units are free', () => {
  assert.equal(solve([2, 2], 4), 0)
  assert.equal(solve([5], 4), 1)
})

test('3987 rejects out-of-range input', () => {
  assert.throws(() => parseInput('{"demands":[],"k":1}'))
  assert.throws(() => parseInput('{"demands":[0],"k":1}'))
  assert.throws(() => parseInput('{"demands":[1],"k":11}'))
})

test('3987 random inputs match the closed form', () => {
  let seed = 3987
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 300; t++) {
    const demands = Array.from({ length: 1 + rnd(8) }, () => 1 + rnd(40))
    const k = 1 + rnd(10)
    const run = buildTrace({ demands, k })
    assert.equal(run.result, closedForm(demands, k), JSON.stringify({ demands, k }))
    checkFrames(run)
  }
})

// Enumerate every case below and run each Python implementation in one python3 process.
// Set A: all demand lists of length 0 to 4 with values 1 to 6, and k from 1 to 4 (6220 cases).
// Set B: all demand lists of length 1 to 2 with values 1 to 40, and k from 1 to 10 (16400 cases).
function enumerateCases() {
  const cases = []
  const lists = (values, maxLen) => {
    const out = [[]]
    let level = [[]]
    for (let len = 1; len <= maxLen; len++) {
      level = level.flatMap(prefix => values.map(v => [...prefix, v]))
      out.push(...level)
    }
    return out
  }
  for (const d of lists([1, 2, 3, 4, 5, 6], 4)) for (let k = 1; k <= 4; k++) cases.push({ demands: d, k })
  for (const d of lists(Array.from({ length: 40 }, (_, i) => i + 1), 2)) {
    if (d.length === 0) continue
    for (let k = 1; k <= 10; k++) cases.push({ demands: d, k })
  }
  return cases
}

function runPython(code, fn, cases) {
  const script = `
import json, sys
ns = {}
exec(sys.argv[1], ns)
f = ns[sys.argv[2]]
cases = json.load(sys.stdin)
print(json.dumps([f(c["demands"], c["k"]) for c in cases]))
`
  const out = spawnSync('python3', ['-c', script, code, fn], { input: JSON.stringify(cases), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  assert.equal(out.status, 0, out.stderr)
  return JSON.parse(out.stdout)
}

test('3987 alternatives and template Python match the solver on every enumerated case', () => {
  const cases = enumerateCases()
  const expected = cases.map(c => solve(c.demands, c.k))
  for (const alt of alternatives) {
    const got = runPython(alt.python, 'min_total_cost', cases)
    const bad = got.findIndex((v, i) => v !== expected[i])
    assert.equal(bad, -1, `${alt.id} disagrees on ${JSON.stringify(cases[bad])}`)
  }
  const got = runPython(template.code, 'process_with_top_ups', cases)
  const bad = got.findIndex((v, i) => v !== expected[i])
  assert.equal(bad, -1, `template disagrees on ${JSON.stringify(cases[bad])}`)
  console.log(`verified ${cases.length} cases for ${alternatives.length} alternatives and the template`)
})
