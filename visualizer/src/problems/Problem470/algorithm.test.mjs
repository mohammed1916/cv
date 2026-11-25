import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle for the mapping: list the 49 (row, col) pairs in order, keep the first 40 that
// come before the rejected tail, and assign values 1..10 cyclically along that list. This does not
// use the solver's arithmetic formula, so it checks the mapping by a different route.
const ACCEPTED_PAIRS = (() => {
  const pairs = []
  for (let row = 1; row <= 7; row++) {
    for (let col = 1; col <= 7; col++) pairs.push([row, col])
  }
  return pairs.slice(0, 40)
})()

function oracleValue(row, col) {
  const position = ACCEPTED_PAIRS.findIndex(([r, c]) => r === row && c === col)
  return position < 0 ? null : (position % 10) + 1
}

test('the 40 accepted pairs map to 1..10 with exactly four pairs per value', () => {
  const counts = new Array(10).fill(0)
  for (let row = 1; row <= 7; row++) {
    for (let col = 1; col <= 7; col++) {
      const value = oracleValue(row, col)
      if (value !== null) counts[value - 1] += 1
    }
  }
  assert.deepEqual(counts, new Array(10).fill(4))
})

test('solver outputs match the oracle mapping replayed over its own rand7 draws', () => {
  for (const n of [1, 2, 7, 16, 500]) {
    const run = buildTrace(n)
    assert.equal(run.result.length, n)
    let cursor = 0
    const replayed = []
    while (replayed.length < n) {
      const row = run.draws[cursor]
      const col = run.draws[cursor + 1]
      cursor += 2
      const value = oracleValue(row, col)
      if (value !== null) replayed.push(value)
    }
    assert.deepEqual(run.result, replayed, `n=${n}`)
    assert.equal(cursor, run.draws.length, 'every drawn rand7 value was consumed in order')
  }
})

test('outputs stay within 1..10 for the largest allowed n', () => {
  const run = buildTrace(100000)
  assert.equal(run.result.length, 100000)
  assert.ok(run.result.every(value => Number.isInteger(value) && value >= 1 && value <= 10))
})

test('rejects non-integer and out-of-range n', () => {
  assert.throws(() => parseInput('0'), /1 to 100000/)
  assert.throws(() => parseInput('100001'), /1 to 100000/)
  assert.throws(() => parseInput('2.5'), /1 to 100000/)
})

test('frames name known phases and existing pseudocode lines, with bounded visual frames', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 16]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).tally.reduce((sum, value) => sum + value, 0), n)
  }
  assert.ok(buildTrace(100000).frames.length < 400, 'visual frames stay bounded')
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(16).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the replayed draws', () => {
  const run = buildTrace(40)
  const script = `${python}\nimport json,sys\ndata = json.loads(sys.argv[1])\ndraws = iter(data['draws'])\nrand7 = lambda: next(draws)\nprint(json.dumps([rand10(rand7) for _ in range(data['n'])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify({ draws: run.draws, n: 40 })], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), run.result)
})
