import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/super-ugly-number.js'

// Independent oracle: enumerate every product of the primes up to a bound, sort, and read the n-th value.
const BOUND = 1_000_000
function oracle(n, primes) {
  const values = new Set()
  const grow = value => {
    if (values.has(value)) return
    values.add(value)
    for (const prime of primes) if (value * prime <= BOUND) grow(value * prime)
  }
  grow(1)
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[n - 1]
}

test('presets and every n up to 14 with several prime sets match the enumeration oracle', () => {
  for (const example of authoredExamples) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ n: example.n, primes: example.primes }))).result, oracle(example.n, example.primes), example.label)
  }
  const sets = [[2], [2, 3], [2, 3, 5], [3, 7, 11], [2, 5, 7, 13], [5, 11, 17, 23, 29]]
  for (const primes of sets) {
    for (let n = 1; n <= 14; n++) {
      assert.equal(buildTrace(parseInput(JSON.stringify({ n, primes }))).result, oracle(n, primes), `n=${n} primes=${primes}`)
    }
  }
})

test('rejects non-prime, unsorted, or out-of-range input', () => {
  assert.throws(() => parseInput('{"n":3,"primes":[2,4]}'), /prime from 2 to 1000/)
  assert.throws(() => parseInput('{"n":3,"primes":[3,2]}'), /ascending/)
  assert.throws(() => parseInput('{"n":3,"primes":[2,2]}'), /ascending/)
  assert.throws(() => parseInput('{"n":0,"primes":[2]}'), /from 1 to 100000/)
  assert.throws(() => parseInput('{"n":3,"primes":[]}'), /between 1 and 100 values/)
  assert.throws(() => parseInput('{"n":25,"primes":[2]}'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ n: example.n, primes: example.primes }))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).value, run.result)
    assert.equal(run.frames.at(-1).ugly.length, example.n)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"n":12,"primes":[2,7,13,19]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and extra cases', () => {
  const cases = [...authoredExamples.map(e => ({ n: e.n, primes: e.primes })), { n: 14, primes: [2, 5, 7, 13] }, { n: 9, primes: [3, 5] }, { n: 1, primes: [17] }]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([nth_super_ugly_number(c['n'], c['primes']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.equal(results[i], oracle(c.n, c.primes), `case ${i}`))
})
