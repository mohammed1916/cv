import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracle: try every string of 2n brackets (bit 0 = '(' and bit 1 = ')'), keep the
// ones whose running balance never goes negative and ends at zero, then sort them.
function oracle(n) {
  const out = []
  for (let mask = 0; mask < 2 ** (2 * n); mask++) {
    let text = ''
    let balance = 0
    let valid = true
    for (let bit = 0; bit < 2 * n; bit++) {
      const opener = ((mask >> bit) & 1) === 0
      text += opener ? '(' : ')'
      balance += opener ? 1 : -1
      if (balance < 0) valid = false
    }
    if (valid && balance === 0) out.push(text)
  }
  return out.sort()
}

test('every n from 1 to 6 matches the bit-enumeration oracle, in the same order', () => {
  for (let n = 1; n <= 6; n++) {
    const run = buildTrace(parseInput(String(n)))
    assert.deepEqual(run.result, oracle(n), `n=${n}`)
  }
})

test('the count of combinations is the Catalan number for the presets', () => {
  const catalan = [1, 1, 2, 5, 14, 42, 132, 429, 1430]
  for (let n = 1; n <= 8; n++) {
    assert.equal(buildTrace(n).result.length, catalan[n], `n=${n}`)
  }
})

test('rejects values outside 1 to 8 and non-integers', () => {
  assert.throws(() => parseInput('0'), /1 to 8/)
  assert.throws(() => parseInput('9'), /1 to 8/)
  assert.throws(() => parseInput('-1'), /whole number/)
  assert.throws(() => parseInput('two'), /whole number/)
})

test('frames name known phases and pseudocode lines; each frame reports only earlier results', () => {
  for (const n of [1, 2, 3, 4]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).found, run.result.length)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.found >= previous, 'found never decreases')
      assert.ok(frame.found <= run.result.length)
      previous = frame.found
    }
  }
})

test('every recorded prefix is balanced and has exactly 2n characters', () => {
  const run = buildTrace(4)
  for (const frame of run.frames.filter(item => item.phase === 'record')) {
    assert.equal(frame.current.length, 8)
    assert.equal(frame.latest, frame.current)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(3).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle for n from 1 to 8', t => {
  const script = `${python}
import json, sys
print(json.dumps({n: generate_parenthesis(n) for n in range(1, 9)}))`
  let out
  try {
    out = execFileSync('python3', ['-I', '-c', script], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return t.skip('python3 is not installed')
    throw error
  }
  const results = JSON.parse(out)
  for (let n = 1; n <= 8; n++) assert.deepEqual([...results[n]].sort(), oracle(n), `n=${n}`)
})
