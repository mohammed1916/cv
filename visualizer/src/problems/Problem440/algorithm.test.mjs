import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, countUnder, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: list 1..n as strings, sort them lexicographically, and read rank k.
function oracle(n, k) {
  const words = Array.from({ length: n }, (_, index) => String(index + 1)).sort()
  return Number(words[k - 1])
}

const CASES = [
  { n: 734, k: 219 },
  { n: 91, k: 1 },
  { n: 91, k: 91 },
  { n: 1, k: 1 },
  { n: 13, k: 2 },
  { n: 100, k: 10 },
  { n: 999, k: 500 },
  { n: 1200, k: 777 },
]

test('subtree-skipping walk matches the sort-based oracle on fixed and exhaustive small inputs', () => {
  for (const { n, k } of CASES) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ n, k }))).result, oracle(n, k), `n=${n} k=${k}`)
  }
  for (let n = 1; n <= 40; n++) {
    for (let k = 1; k <= n; k++) {
      assert.equal(buildTrace({ n, k }).result, oracle(n, k), `n=${n} k=${k}`)
    }
  }
})

test('countUnder counts the integers in [1, n] beneath a prefix', () => {
  const brute = (prefix, n) => Array.from({ length: n }, (_, i) => String(i + 1)).filter(s => s.startsWith(String(prefix))).length
  for (const [prefix, n] of [[1, 13], [1, 100], [2, 734], [10, 99], [7, 1000], [1, 1]]) {
    assert.equal(countUnder(prefix, n).count, brute(prefix, n), `prefix=${prefix} n=${n}`)
  }
})

test('rejects malformed input and violations of the official constraints', () => {
  assert.throws(() => parseInput('x'), /JSON object/)
  assert.throws(() => parseInput('{"n":5}'), /integer fields/)
  assert.throws(() => parseInput('{"n":5,"k":6}'), /1 <= k <= n/)
  assert.throws(() => parseInput('{"n":0,"k":1}'), /between 1 and 10\^9/)
  assert.throws(() => parseInput('{"n":1000000001,"k":1}'), /between 1 and 10\^9/)
})

test('frames name known phases and existing pseudocode lines, and end with the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { n, k } of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ n, k }))))
    assert.equal(run.frames.at(-1).phase, 'complete')
    assert.equal(run.frames.at(-1).cur, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ n: 734, k: 219 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...CASES, { n: 40, k: 17 }, { n: 500, k: 123 }, { n: 1000000000, k: 1 }, { n: 1000000000, k: 1000000000 }]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_kth_number(c['n'], c['k']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  // Large n cannot be sorted directly, so only small cases use the oracle; the rest use known ranks.
  assert.equal(results[cases.length - 2], 1)
  assert.equal(results[cases.length - 1], 999999999)
  cases.slice(0, CASES.length + 1).forEach(({ n, k }, index) => assert.equal(results[index], oracle(n, k), `n=${n} k=${k}`))
})
