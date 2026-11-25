import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b))

// Independent oracle, checked from the mathematics rather than by re-running the long division.
// 1. The string's value equals numerator/denominator exactly (BigInt cross-multiplication).
// 2. The non-repeating part has length k = max(power of 2, power of 5) in the reduced denominator.
// 3. The repeating part has length equal to the multiplicative order of 10 modulo the remaining factor.
function checkOracle(numerator, denominator, text) {
  const negative = text.startsWith('-')
  const body = negative ? text.slice(1) : text
  const [intPart, fracPart = ''] = body.split('.')
  const open = fracPart.indexOf('(')
  const prefix = open === -1 ? fracPart : fracPart.slice(0, open)
  const repeat = open === -1 ? '' : fracPart.slice(open + 1, -1)
  const A = 10n ** BigInt(prefix.length)
  const B = repeat ? 10n ** BigInt(repeat.length) - 1n : 1n
  const P = BigInt(prefix || '0')
  const R = repeat ? BigInt(repeat) : 0n
  let p = BigInt(intPart) * A * B + P * B + R
  const q = A * B
  if (negative) p = -p
  const n = BigInt(numerator)
  const d = BigInt(denominator)
  assert.equal(p * d, n * q, `value of ${text}`)

  const g = gcd(n < 0n ? -n : n, d < 0n ? -d : d)
  let reduced = (d < 0n ? -d : d) / g
  let k = 0
  let twos = 0
  let fives = 0
  while (reduced % 2n === 0n) { reduced /= 2n; twos++ }
  while (reduced % 5n === 0n) { reduced /= 5n; fives++ }
  k = Math.max(twos, fives)
  assert.equal(prefix.length, k, `pre-period length for ${numerator}/${denominator}`)
  let period = 0
  if (reduced > 1n) {
    let value = 10n % reduced
    period = 1
    while (value !== 1n) { value = (value * 10n) % reduced; period++ }
  }
  assert.equal(repeat.length, period, `period length for ${numerator}/${denominator}`)
}

function sampleCases() {
  let seed = 61
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff)
  const cases = [
    [1, 2], [2, 1], [4, 333], [1, 3], [17, 66], [5, 17], [29, 16], [-23, 12], [42, 7], [0, 19],
    [-2147483647, 1], [-7, -14], [1, 9], [37, 61], [1, 7], [22, 7], [-1, 6], [1, -6], [0, -19],
  ]
  for (let trial = 0; trial < 400; trial++) {
    let denominator = (next() % 999) + 1
    if (next() % 2) denominator = -denominator
    const numerator = (next() % 2001) - 1000
    cases.push([numerator, denominator])
  }
  return cases
}

test('every sampled fraction satisfies the value and cycle-length oracle', () => {
  for (const [numerator, denominator] of sampleCases()) {
    const run = buildTrace(parseInput(JSON.stringify({ numerator, denominator })))
    if (numerator === 0) {
      assert.equal(run.result, '0')
      continue
    }
    checkOracle(numerator, denominator, run.result)
  }
})

test('known answers and sign handling, including 0 over a negative denominator', () => {
  const answer = (numerator, denominator) => buildTrace(parseInput(JSON.stringify({ numerator, denominator }))).result
  assert.equal(answer(1, 2), '0.5')
  assert.equal(answer(2, 1), '2')
  assert.equal(answer(4, 333), '0.(012)')
  assert.equal(answer(1, 6), '0.1(6)')
  assert.equal(answer(-1, 6), '-0.1(6)')
  assert.equal(answer(0, -19), '0')
})

test('rejects invalid denominators and the labelled visual limit', () => {
  assert.throws(() => parseInput('[1,2]'), /JSON object/)
  assert.throws(() => parseInput('{"numerator":1,"denominator":0}'), /must not be 0/)
  assert.throws(() => parseInput('{"numerator":2147483648,"denominator":1}'), /32-bit/)
  assert.throws(() => parseInput('{"numerator":1,"denominator":1001}'), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [numerator, denominator] of [[0, 5], [4, 2], [17, 66], [-7, -14]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ numerator, denominator }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ numerator: 17, denominator: 66 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution returns the same strings as the trace', () => {
  const cases = sampleCases().slice(0, 40)
  const script = `${python}\nimport json,sys\nprint(json.dumps([fraction_to_decimal(n, d) for n, d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([numerator, denominator], index) => {
    assert.equal(results[index], buildTrace({ numerator, denominator }).result, `${numerator}/${denominator}`)
  })
})
