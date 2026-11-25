import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every title of one to three letters in spreadsheet order.
// A title's column number is its position in that list, so no arithmetic from the solver is reused.
const LETTERS = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))
const ORDERED = []
for (const a of LETTERS) ORDERED.push(a)
for (const a of LETTERS) for (const b of LETTERS) ORDERED.push(a + b)
for (const a of LETTERS) for (const b of LETTERS) for (const c of LETTERS) ORDERED.push(a + b + c)
const oracle = title => ORDERED.indexOf(title) + 1

// Independent decoder for any length: read the letters as bijective base-26 digits (A=1 ... Z=26).
function decode(title) {
  let value = 0
  for (const ch of title) value = value * 26 + (ch.charCodeAt(0) - 64)
  return value
}

test('single letters, the Z-to-AA boundary and the three-letter boundary match the enumeration', () => {
  for (const title of ['A', 'B', 'Z', 'AA', 'AB', 'AZ', 'BA', 'ZY', 'ZZ', 'AAA', 'AAB', 'ZZZ']) {
    assert.equal(buildTrace(title).result, oracle(title), title)
  }
})

test('every title of one to three letters matches the enumeration', () => {
  for (const title of ORDERED) assert.equal(buildTrace(title).result, oracle(title), title)
})

test('the official upper end FXSHRXW equals 2147483647 by an independent rank formula', () => {
  // Titles shorter than seven letters: 26^1 + ... + 26^6. Then rank the seven-letter title from zero.
  let shorter = 0
  for (let k = 1; k <= 6; k++) shorter += 26 ** k
  const digits = 'FXSHRXW'.split('').map(ch => ch.charCodeAt(0) - 65)
  const rank = digits.reduce((acc, d) => acc * 26 + d, 0)
  assert.equal(shorter + rank + 1, 2147483647)
  assert.equal(buildTrace('FXSHRXW').result, 2147483647)
})

test('parseInput enforces the length, letter and official range rules', () => {
  assert.equal(parseInput(' AB '), 'AB')
  assert.throws(() => parseInput(''), /1 to 7 uppercase letters/)
  assert.throws(() => parseInput('ab'), /1 to 7 uppercase letters/)
  assert.throws(() => parseInput('ABCDEFGH'), /1 to 7 uppercase letters/)
  assert.throws(() => parseInput('ZZZZZZZ'), /official range/)
})

test('frames name known phases and pseudocode lines, and the running result never shrinks', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const title of ['A', 'BQXZ', 'FXSHRXW']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(title))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.result >= previous, `${title}: result decreased`)
      previous = frame.result
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('ZY').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary titles', () => {
  const inputs = ['A', 'Z', 'AA', 'AB', 'ZY', 'AAA', 'ZZZ', 'BQXZ', 'FXSHRXW']
  const script = `${python}\nimport json,sys\nprint(json.dumps({t: title_to_number(t) for t in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const title of inputs) assert.equal(results[title], decode(title), title)
})
