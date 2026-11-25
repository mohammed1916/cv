import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every integer in [0, 10^n) and keep those with distinct digits.
function oracle(n) {
  let total = 0
  for (let value = 0; value < 10 ** n; value++) {
    const digits = String(value)
    if (new Set(digits).size === digits.length) total++
  }
  return total
}

test('every n from 0 to 5 matches the enumeration oracle', () => {
  for (let n = 0; n <= 5; n++) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('n up to 8 is checked against the closed-form sum of permutations', () => {
  // Independent closed form: sum over lengths L of 9 * P(9, L-1), with 1 for zero.
  const expected = [1, 10, 91, 739, 5275, 32491, 168571, 712891, 2345851]
  for (let n = 0; n <= 8; n++) assert.equal(buildTrace(parseInput(String(n))).result, expected[n], `n=${n}`)
})

test('rejects malformed or out-of-range input', () => {
  assert.throws(() => parseInput('-1'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
  assert.throws(() => parseInput('9'), /0 to 8/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 2, 5]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).count, run.result)
  }
})

test('every highlighted pseudocode line maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('6')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [0, 1, 2, 3, 4, 5]
  const script = `${python}\nimport json,sys\nprint(json.dumps([count_numbers_with_unique_digits(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
