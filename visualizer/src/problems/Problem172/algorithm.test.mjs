import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: compute n! exactly with BigInt and count the zeros at the end of its decimal text.
function oracle(n) {
  let factorial = 1n
  for (let k = 2n; k <= BigInt(n); k++) factorial *= k
  const digits = factorial.toString()
  let zeros = 0
  for (let i = digits.length - 1; i >= 0 && digits[i] === '0'; i--) zeros++
  return zeros
}

test('every n from 0 to 300 matches the exact factorial oracle', () => {
  for (let n = 0; n <= 300; n++) assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
})

test('boundary and power-of-five values match the exact factorial oracle', () => {
  for (const n of [4, 5, 24, 25, 26, 124, 125, 126, 130, 624, 625, 1000, 3125, 10000]) {
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('the official maximum 10000 gives 2499', () => {
  // Independent of the oracle: the exact sum of floor(10000 / 5^k) for k = 1..5 by hand is 2000 + 400 + 80 + 16 + 3.
  assert.equal(2000 + 400 + 80 + 16 + 3, 2499)
  assert.equal(buildTrace(10000).result, 2499)
})

test('parseInput enforces 0 to 10000 and rejects other text', () => {
  assert.equal(parseInput(' 130 '), 130)
  assert.equal(parseInput('0'), 0)
  assert.throws(() => parseInput('10001'), /0 to 10000/)
  assert.throws(() => parseInput('-1'), /0 to 10000/)
  assert.throws(() => parseInput('2.5'), /0 to 10000/)
})

test('frames name known phases and pseudocode lines, and each quotient belongs to its divisor', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 4, 130, 10000]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).zeros, run.result)
    for (const frame of run.frames.filter(item => item.phase === 'add')) {
      assert.equal(frame.quotient, Math.floor(frame.n / frame.divisor))
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(130).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the exact factorial oracle', () => {
  const inputs = [0, 1, 3, 4, 5, 25, 30, 125, 130, 1000, 10000]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): trailing_zeroes(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.equal(results[String(n)], oracle(n), `n=${n}`)
})
