import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: entry c of row r is the binomial coefficient C(r, c), computed multiplicatively.
function binomial(r, c) {
  let value = 1
  for (let i = 1; i <= c; i++) value = (value * (r - c + i)) / i
  return value
}
function oracle(numRows) {
  return Array.from({ length: numRows }, (_, r) => Array.from({ length: r + 1 }, (_, c) => binomial(r, c)))
}

test('every size from 1 to 30 matches the binomial oracle', () => {
  for (let n = 1; n <= 30; n++) assert.deepEqual(buildTrace(n).result, oracle(n), `rows=${n}`)
})

test('each row sums to a power of two, which the recurrence must also produce', () => {
  const rows = buildTrace(12).result
  rows.forEach((row, r) => assert.equal(row.reduce((a, b) => a + b, 0), 2 ** r))
})

test('parseInput accepts row counts from 1 to 30 only', () => {
  assert.equal(parseInput(' 5 '), 5)
  for (const bad of ['0', '31', 'x', '2.5', '']) assert.throws(() => parseInput(bad), /1 to 30/)
})

test('frames obey the workspace contract and are complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(5))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).rows, run.result)
  // Finished rows never change after they are added.
  for (let f = 1; f < run.frames.length; f++) {
    run.frames[f - 1].rows.forEach((row, r) => assert.deepEqual(run.frames[f].rows[r], row, `frame ${f} row ${r}`))
  }
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json, sys\nprint(json.dumps({n: generate(n) for n in range(1, 31)}))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (let n = 1; n <= 30; n++) assert.deepEqual(results[n], oracle(n), `rows=${n}`)
})
