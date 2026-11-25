import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, INT_MIN, INT_MAX } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: reverse the decimal text with BigInt, then apply the 32-bit range.
function oracle(x) {
  const sign = x < 0 ? -1n : 1n
  const reversed = BigInt(Math.abs(x).toString().split('').reverse().join(''))
  const value = sign * reversed
  return value > BigInt(INT_MAX) || value < BigInt(INT_MIN) ? 0 : Number(value)
}

// Deterministic pseudo-random generator so failures are reproducible.
function* samples(seed, count) {
  let state = seed
  for (let i = 0; i < count; i++) {
    state = (state * 1103515245 + 12345) % 2147483648
    const magnitude = state % 2 === 0 ? state : state % 1000
    yield state % 3 === 0 ? -magnitude : magnitude
  }
}

test('matches the BigInt oracle on fixed boundary values and seeded samples', () => {
  const fixed = [0, 7, -7, 10, -10, 120, -120, 1534236469, 1563847412, INT_MAX, INT_MIN, INT_MAX - 1, INT_MIN + 1, 1000000003, -1000000003, 903456780]
  for (const x of [...fixed, ...samples(42, 500)]) {
    assert.equal(buildTrace(x).result, oracle(x), `x=${x}`)
  }
})

test('rejects values outside the 32-bit signed range and non-integers', () => {
  assert.throws(() => parseInput('2147483648'), /32-bit/)
  assert.throws(() => parseInput('-2147483649'), /32-bit/)
  assert.throws(() => parseInput('1.5'), /whole number/)
  assert.throws(() => parseInput(''), /whole number/)
  assert.equal(parseInput(' -2147483648 '), INT_MIN)
})

test('overflow is detected by the bound checks, not by the final value', () => {
  const positive = buildTrace(1563847412)
  assert.equal(positive.result, 0)
  assert.equal(positive.frames.at(-1).overflow, true)
  const negative = buildTrace(-1563847412)
  assert.equal(negative.result, 0)
  assert.equal(negative.frames.at(-1).overflow, true)
})

test('frames use known phases, existing pseudocode lines, and no later state', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const x of [0, 7, -483700, 708304126, 1563847412, -2147483648]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(x))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).answer, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = [0, 7, -7, 10, 120, -483700, 1534236469, 1563847412, INT_MAX, INT_MIN, ...samples(7, 60)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([Solution().reverse(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
