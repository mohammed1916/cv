import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, findStrobogrammatic, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import authoredExamples from '../../config/examples/strobogrammatic-number-ii.js'

// Independent oracle: enumerate every string of length n over the rotatable digits, keep those
// that equal their own 180-degree rotation, and drop leading zeros (except the number 0).
function oracle(n) {
  const flip = { 0: '0', 1: '1', 6: '9', 8: '8', 9: '6' }
  const digits = ['0', '1', '6', '8', '9']
  let strings = ['']
  for (let k = 0; k < n; k++) strings = strings.flatMap(prefix => digits.map(d => prefix + d))
  return strings
    .filter(s => (n === 1 || s[0] !== '0'))
    .filter(s => {
      let rotated = ''
      for (let k = s.length - 1; k >= 0; k--) rotated += flip[s[k]]
      return rotated === s
    })
    .sort()
}

test('for every length 1 to 6 the solver and the trace both match the enumeration oracle', () => {
  for (let n = 1; n <= 6; n++) {
    assert.deepEqual([...findStrobogrammatic(n)].sort(), oracle(n), `solver n=${n}`)
    assert.deepEqual([...buildTrace(n).result].sort(), oracle(n), `trace n=${n}`)
  }
})

test('the authored presets match the oracle', () => {
  for (const example of authoredExamples) {
    const n = example.input[0]
    assert.deepEqual([...buildTrace(n).result].sort(), oracle(n), example.label)
  }
})

test('result sizes follow the closed form for lengths up to 14 (solver only)', () => {
  // Even n: 4 * 5^(n/2 - 1). Odd n >= 3: 12 * 5^((n - 3) / 2). n = 1: 3.
  const expected = n => (n === 1 ? 3 : n % 2 === 0 ? 4 * 5 ** (n / 2 - 1) : 12 * 5 ** ((n - 3) / 2))
  for (let n = 1; n <= 14; n++) assert.equal(findStrobogrammatic(n).length, expected(n), `n=${n}`)
})

test('rejects non-numeric and out-of-range n, and labels the visual limit', () => {
  assert.throws(() => parseInput('abc'), /whole number/)
  assert.throws(() => parseInput('0'), /between 1 and 14/)
  assert.throws(() => parseInput('15'), /between 1 and 14/)
  assert.throws(() => buildTrace(7), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame returns the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 3, 4, 6]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line a frame highlights has a Python line in the map', () => {
  const used = new Set(buildTrace(4).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python find_strobogrammatic agrees with the oracle for lengths 1 to 6 and has 62500 results for n = 14', () => {
  const script = `${python}\nimport json\nprint(json.dumps({'results': {str(n): sorted(find_strobogrammatic(n)) for n in range(1, 7)}, 'count14': len(find_strobogrammatic(14))}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const parsed = JSON.parse(out)
  for (let n = 1; n <= 6; n++) assert.deepEqual(parsed.results[String(n)], oracle(n), `python n=${n}`)
  assert.equal(parsed.count14, 4 * 5 ** 6)
})
