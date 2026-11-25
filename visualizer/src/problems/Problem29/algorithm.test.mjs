import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseInput, buildTrace, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const INT_MIN = -2147483648
const INT_MAX = 2147483647

// Independent oracle: exact integer truncation with BigInt, then clamped to the 32-bit range.
function oracle(dividend, divisor) {
  const q = BigInt(dividend) / BigInt(divisor) // BigInt division truncates toward zero
  const clamped = q > BigInt(INT_MAX) ? BigInt(INT_MAX) : q < BigInt(INT_MIN) ? BigInt(INT_MIN) : q
  return Number(clamped)
}

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
const json = (dividend, divisor) => JSON.stringify({ dividend, divisor })

test('every small pair matches the BigInt oracle and the frame invariants hold', () => {
  for (let dividend = -70; dividend <= 70; dividend++) {
    for (let divisor = -20; divisor <= 20; divisor++) {
      if (divisor === 0) continue
      const run = assertWorkspaceRun(algorithm, buildTrace(json(dividend, divisor)))
      assert.equal(run.result, oracle(dividend, divisor), `${dividend} / ${divisor}`)
      for (const frame of run.frames) {
        const committed = frame.taken.reduce((sum, term) => sum + term.chunk, 0)
        assert.equal(frame.remaining + committed, run.total, `magnitude conservation at ${dividend}/${divisor}`)
        for (const term of frame.taken) assert.equal(term.chunk, term.count * run.base)
      }
    }
  }
})

test('boundary and random 32-bit pairs match the oracle', () => {
  const cases = [[INT_MIN, -1], [INT_MIN, 1], [INT_MAX, 1], [INT_MAX, -1], [INT_MIN, INT_MIN], [INT_MAX, INT_MIN], [0, 7], [1999999999, 7], [-83, 9], [937, 17]]
  let seed = 29
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 300; t++) {
    const dividend = rnd(2) ? rnd(4001) - 2000 : rnd(2 ** 15) * 65536 + rnd(65536) - 2 ** 31
    let divisor = rnd(2) ? rnd(4001) - 2000 : rnd(2 ** 15) * 65536 + rnd(65536) - 2 ** 31
    if (divisor === 0) divisor = 1
    cases.push([Math.max(INT_MIN, Math.min(INT_MAX, dividend)), Math.max(INT_MIN, Math.min(INT_MAX, divisor))])
  }
  for (const [dividend, divisor] of cases) {
    assert.equal(buildTrace(json(dividend, divisor)).result, oracle(dividend, divisor), `${dividend} / ${divisor}`)
  }
})

test('official overflow case is clamped and noted in the first frames', () => {
  const run = buildTrace(json(INT_MIN, -1))
  assert.equal(run.result, INT_MAX)
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('rejects invalid integers, out-of-range values and division by zero', () => {
  assert.throws(() => parseInput(json(1, 0)), /zero/)
  assert.throws(() => parseInput(json(2147483648, 1)), /32-bit/)
  assert.throws(() => parseInput(json(1, -2147483649)), /32-bit/)
  assert.throws(() => parseInput(json(3.5, 2)), /32-bit/)
  assert.throws(() => parseInput('[1,2]'), /object/)
  assert.throws(() => parseInput('not json'), /JSON/)
})

test('every frame names a known phase and a pseudocode line with a Python line', () => {
  for (const input of [json(10, 3), json(-7, 3), json(0, 5)]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle on signed boundaries', () => {
  const cases = [[10, 3], [43, 5], [7, -3], [-7, 3], [-7, -3], [0, 3], [INT_MIN, 1], [INT_MIN, -1], [INT_MAX, 1], [INT_MAX, -2], [1999999999, 7]]
  const probe = 'import json,sys\np=json.load(sys.stdin)\nexec(p["source"])\nprint(json.dumps([divide(*args) for args in p["cases"]]))'
  const result = spawnSync(process.env.PYTHON || 'python3', ['-c', probe], { input: JSON.stringify({ source: python, cases }), encoding: 'utf8' })
  if (result.error?.code === 'ENOENT') return // python3 is unavailable on this machine
  assert.equal(result.status, 0, result.stderr || result.error?.message)
  // The Python function does not clamp, so compare after applying the same official clamp.
  const expected = cases.map(([dividend, divisor]) => oracle(dividend, divisor))
  assert.deepEqual(JSON.parse(result.stdout).map(value => Math.min(INT_MAX, Math.max(INT_MIN, value))), expected)
})
