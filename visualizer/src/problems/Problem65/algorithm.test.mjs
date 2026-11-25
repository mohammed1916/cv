import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a regular expression for the decimal-with-exponent grammar.
const GRAMMAR = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/
const oracle = s => GRAMMAR.test(s)

const CASES = [
  '0', '-0', '+.729', '83.', '.', 'e', '3.e5', '-734.062e+12', '7.3e+', '--42', '93q2', '7e2.5',
  '1e', '1e5e5', '1.2.3', '+-1', '1-', '0e0', '.5e-3', '2e+-3', 'abc', 'E9', '12345678901234567890',
]

test('the scan agrees with the regular-expression oracle on representative strings', () => {
  for (const s of CASES) {
    const run = buildTrace(parseInput(s))
    assert.equal(run.result, oracle(s), `s=${s}`)
  }
})

test('exhaustive short strings over the alphabet agree with the oracle', () => {
  const alphabet = ['0', '1', '.', 'e', '+', '-', 'x']
  let count = 0
  const extend = prefix => {
    if (prefix.length > 0) {
      assert.equal(buildTrace(prefix).result, oracle(prefix), `s=${prefix}`)
      count++
    }
    if (prefix.length < 4) for (const c of alphabet) extend(prefix + c)
  }
  extend('')
  assert.ok(count > 1000)
})

test('parseInput enforces the official length and character set', () => {
  assert.throws(() => parseInput(''), /between 1 and 20/)
  assert.throws(() => parseInput('1'.repeat(21)), /between 1 and 20/)
  assert.throws(() => parseInput('1 2'), /Use only/)
  assert.throws(() => parseInput('1,5'), /Use only/)
  assert.equal(parseInput('1'.repeat(20)), '1'.repeat(20))
})

test('frames name known phases and existing pseudocode lines; the last frame carries the verdict', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    // Snapshots are independent: each frame owns its character and flag copies.
    assert.equal(new Set(run.frames.map(frame => frame.chars)).size, run.frames.length)
    assert.equal(new Set(run.frames.map(frame => frame.flags)).size, run.frames.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(CASES.flatMap(s => buildTrace(s).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: is_number(s) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const s of CASES) assert.equal(results[s], oracle(s), `s=${s}`)
})
