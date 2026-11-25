import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Oracle 1: literal concatenation of 1, 2, 3, ... (feasible for small n).
function literalDigit(n) {
  let text = ''
  for (let x = 1; text.length < n; x++) text += String(x)
  return Number(text[n - 1])
}

// Oracle 2 (any n): cumulative digit count C(x) = digits in 1..x, found by binary search on x.
function cumulativeDigits(x) {
  let total = 0
  for (let digits = 1, low = 1; low <= x; digits++, low *= 10) {
    const high = Math.min(x, low * 10 - 1)
    total += (high - low + 1) * digits
  }
  return total
}
function searchDigit(n) {
  let low = 1
  let high = 2 ** 31
  while (low < high) {
    const mid = Math.floor((low + high) / 2)
    if (cumulativeDigits(mid) >= n) high = mid
    else low = mid + 1
  }
  const before = cumulativeDigits(low - 1)
  return Number(String(low)[n - before - 1])
}

test('small positions match the literal concatenation', () => {
  for (let n = 1; n <= 3000; n++) assert.equal(buildTrace(n).result, literalDigit(n), `n=${n}`)
})

test('block boundaries and large positions match the cumulative-count oracle', () => {
  const boundaries = [1, 9, 10, 11, 189, 190, 191, 2889, 2890, 999999, 1000000, 123456789, 2147483646, 2147483647]
  for (const n of boundaries) assert.equal(buildTrace(n).result, searchDigit(n), `n=${n}`)
  for (let n = 1; n < 200000; n += 997) assert.equal(buildTrace(n).result, searchDigit(n), `n=${n}`)
})

test('frames name known phases and existing pseudocode lines, and the final frame records the digit', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [734, 9, 10, 189, 190]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).digit, run.result)
  }
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('0'), /between 1 and/)
  assert.throws(() => parseInput('2147483648'), /between 1 and/)
  assert.throws(() => parseInput('-3'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
})

test('Python solution agrees with the oracle on boundary and sampled positions', () => {
  const inputs = [1, 9, 10, 189, 190, 734, 2889, 2890, 123456789, 2147483647]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_nth_digit(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' }))
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  inputs.forEach((n, index) => assert.equal(out[index], searchDigit(n), `n=${n}`))
})
