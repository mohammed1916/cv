import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const isPalindrome = text => text === [...text].reverse().join('')

// Independent oracle: branch and bound over factor pairs i <= j, largest product first.
// It never builds palindromes, so it does not share the solver's method.
function oracle(n) {
  const hi = 10 ** n - 1
  const lo = 10 ** (n - 1)
  let best = 0
  for (let i = hi; i >= lo; i--) {
    if (i * hi < best) break
    for (let j = hi; j >= i; j--) {
      const product = i * j
      if (product <= best) break
      if (isPalindrome(String(product))) {
        best = product
        break
      }
    }
  }
  return String(best)
}

test('largest palindrome matches the factor-pair oracle for n = 1 to 6', () => {
  for (let n = 1; n <= 6; n++) {
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('known answers for the largest n allowed by the official constraint', () => {
  assert.equal(buildTrace(7).result, '99956644665999')
  assert.equal(buildTrace(8).result, '9999000000009999')
})

test('rejects inputs outside the official constraint', () => {
  assert.throws(() => parseInput('0'), /1 <= n <= 8/)
  assert.throws(() => parseInput('9'), /1 <= n <= 8/)
  assert.throws(() => parseInput('-1'), /whole number/)
  assert.throws(() => parseInput('2.5'), /whole number/)
})

test('frames name known phases and existing pseudocode lines, and every found answer is a valid factorisation', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 3, 4, 5]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.result, run.result)
    const lo = 10n ** BigInt(n - 1)
    const hi = 10n ** BigInt(n) - 1n
    if (n === 1) continue
    for (const frame of run.frames.filter(frame => frame.phase === 'candidate')) {
      assert.ok(isPalindrome(frame.p), `candidate ${frame.p} is a palindrome`)
    }
    const found = run.frames.find(frame => frame.phase === 'found')
    const factor = BigInt(found.factor)
    const other = BigInt(found.other)
    assert.equal(factor * other, BigInt(found.p))
    assert.ok(factor >= lo && factor <= hi && other >= lo && other <= hi, `factors in range for n=${n}`)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(3).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle for n = 1 to 5', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps({n: largest_palindrome(n) for n in range(1, 6)}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (let n = 1; n <= 5; n++) assert.equal(String(results[n]), oracle(n), `n=${n}`)
})
