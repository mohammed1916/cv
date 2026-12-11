import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput, code, python } from './algorithm.js'

const solve = (nums, pre) => buildTrace(parseInput(JSON.stringify({ nums, pre }))).result
const pyLineCount = python.trim().split('\n').length

// Independent oracle for n <= 4: enumerate every permutation and run Floyd-Warshall on the move graph.
function oracle(nums, pre) {
  const n = nums.length
  const perms = []
  const build = (prefix, rest) => {
    if (!rest.length) { perms.push(prefix); return }
    rest.forEach((v, i) => build([...prefix, v], rest.filter((_, j) => j !== i)))
  }
  build([], [...Array(n).keys()])
  const id = p => perms.findIndex(q => q.join() === p.join())
  const m = perms.length
  const d = Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => (i === j ? 0 : Infinity)))
  perms.forEach((p, i) => pre.forEach(len => {
    const q = [...p.slice(0, len).reverse(), ...p.slice(len)]
    d[i][id(q)] = Math.min(d[i][id(q)], 1)
  }))
  for (let k = 0; k < m; k++) for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j])
  const best = d[id(nums)][id([...Array(n).keys()])]
  return best === Infinity ? -1 : best
}

test('3991 hand-checked values', () => {
  assert.equal(solve([0, 1, 2], [2]), 0)
  assert.equal(solve([1, 0], [2]), 1)
  assert.equal(solve([2, 0, 1], [3]), -1)
  assert.equal(solve([2, 0, 1], [2, 3]), 2)
  assert.equal(solve([1, 0, 2], [2]), 1)
  assert.equal(solve([1, 2, 0], [2]), -1)
})

test('3991 rejects bad inputs', () => {
  assert.throws(() => parseInput('{"nums":[0,0],"pre":[2]}'))
  assert.throws(() => parseInput('{"nums":[0,1],"pre":[3]}'))
  assert.throws(() => parseInput('{"nums":[0,1],"pre":[2,2]}'))
  assert.throws(() => parseInput('[0,1]'))
})

test('3991 BFS agrees with the Floyd-Warshall oracle for n up to 4', () => {
  const perms = [[0], [0, 1], [1, 0], [0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]]
  for (const nums of perms) {
    for (const pre of [[2], [3], [2, 3], [4], [1, 3], [2, 4], [3, 4, 2]]) {
      const usable = pre.filter(len => len <= nums.length)
      if (!usable.length) continue
      assert.equal(solve(nums, usable), oracle(nums, usable), JSON.stringify({ nums, usable }))
    }
  }
})

test('3991 frame invariants hold', () => {
  const run = buildTrace(parseInput('{"nums":[2,0,3,1],"pre":[2,4,3]}'))
  assert.equal(run.frames[run.frames.length - 1].phase, 'done')
  for (const frame of run.frames) {
    assert.ok(frame.activeLine >= 1 && frame.activeLine <= code.length)
    assert.ok(frame.pythonLine >= 1 && frame.pythonLine <= pyLineCount)
    assert.ok(frame.seen >= 1)
  }
})

import { spawnSync } from 'node:child_process'
import { alternatives } from './algorithm.js'
import { template } from './templates.js'

// Every permutation of 0..n-1 paired with every non-empty set of allowed prefix lengths.
function allCases(maxN) {
  const cases = []
  for (let n = 1; n <= maxN; n++) {
    const perms = []
    const build = (prefix, rest) => {
      if (!rest.length) { perms.push(prefix); return }
      rest.forEach((v, i) => build([...prefix, v], rest.filter((_, j) => j !== i)))
    }
    build([], [...Array(n).keys()])
    for (let mask = 1; mask < 1 << n; mask++) {
      const pre = []
      for (let len = 1; len <= n; len++) if (mask & (1 << (len - 1))) pre.push(len)
      for (const nums of perms) cases.push({ nums, pre })
    }
  }
  return cases
}

function runPython(source, driver, cases) {
  const r = spawnSync('python3', ['-I', '-c', `${source}\n${driver}`], { input: JSON.stringify(cases), encoding: 'utf8', maxBuffer: 1 << 26 })
  if (r.status !== 0) throw new Error(r.stderr)
  return JSON.parse(r.stdout)
}

const minDriver = `import json, sys
cases = json.load(sys.stdin)
print(json.dumps([min_prefix_reversals(c["nums"], c["pre"]) for c in cases]))`

const templateDriver = `import json, sys
cases = json.load(sys.stdin)
out = []
for c in cases:
    nums, pre = c["nums"], c["pre"]
    target = tuple(range(len(nums)))
    moves = lambda cur: [tuple(cur[:L][::-1]) + cur[L:] for L in pre]
    out.append(shortest_moves(tuple(nums), lambda s: s == target, moves))
print(json.dumps(out))`

test('3991 alternatives match the breadth-first solution on every input with n up to 5', () => {
  const cases = allCases(5)
  const expected = cases.map(c => solve(c.nums, c.pre))
  assert.equal(alternatives.length, 2)
  for (const alt of alternatives) {
    assert.equal(alt.code, alt.python)
    const got = runPython(alt.python, minDriver, cases)
    const bad = cases.findIndex((c, i) => got[i] !== expected[i])
    assert.equal(bad, -1, `${alt.id} on ${JSON.stringify(cases[bad])}: got ${got[bad]}, want ${expected[bad]}`)
  }
})

// Iterative deepening costs about 0.6 s per unreachable n = 6 case, so only the bidirectional search is run exhaustively at n = 6.
test('3991 bidirectional alternative matches the breadth-first solution for n = 6', () => {
  const cases = allCases(6).filter(c => c.nums.length === 6)
  const expected = cases.map(c => solve(c.nums, c.pre))
  for (const alt of alternatives.filter(a => a.id === 'bidirectional-bfs')) {
    const got = runPython(alt.python, minDriver, cases)
    const bad = cases.findIndex((c, i) => got[i] !== expected[i])
    assert.equal(bad, -1, `${alt.id} on ${JSON.stringify(cases[bad])}`)
  }
})

test('3991 template code matches the breadth-first solution on every input with n up to 6', () => {
  const cases = allCases(6)
  const expected = cases.map(c => solve(c.nums, c.pre))
  const got = runPython(template.code, templateDriver, cases)
  const bad = cases.findIndex((c, i) => got[i] !== expected[i])
  assert.equal(bad, -1, `template on ${JSON.stringify(cases[bad])}`)
})
