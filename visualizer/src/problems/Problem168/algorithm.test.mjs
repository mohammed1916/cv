import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: list every title of length 1 to 3 in spreadsheet order (A, B, ..., Z, AA, AB, ...).
// Column n is the n-th entry, so the list index gives the expected answer without any arithmetic.
const LETTERS = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))
const ORDERED = []
for (const a of LETTERS) ORDERED.push(a)
for (const a of LETTERS) for (const b of LETTERS) ORDERED.push(a + b)
for (const a of LETTERS) for (const b of LETTERS) for (const c of LETTERS) ORDERED.push(a + b + c)

// Independent decoder: read the letters as bijective base-26 digits (A=1 ... Z=26) and rebuild the number.
function decode(title) {
  let value = 0
  for (const ch of title) value = value * 26 + (ch.charCodeAt(0) - 64)
  return value
}
const oracle = n => ORDERED[n - 1]

test('small columns and boundaries match the spreadsheet order', () => {
  for (const n of [1, 2, 26, 27, 28, 52, 53, 701, 702, 703, 18278]) {
    assert.equal(buildTrace(n).result, oracle(n), `column ${n}`)
  }
})

test('every column from 1 to 18278 matches the enumerated oracle', () => {
  for (let n = 1; n <= ORDERED.length; n++) {
    assert.equal(buildTrace(n).result, oracle(n), `column ${n}`)
  }
})

test('the largest accepted column decodes back to itself', () => {
  const run = buildTrace(2147483647)
  assert.match(run.result, /^[A-Z]+$/)
  assert.equal(decode(run.result), 2147483647)
  assert.equal(run.result, 'FXSHRXW') // the official range end, verified in local-reference raw statement
  assert.equal(run.frames.at(-1).phase, 'done')
})

test('every column from 1 to 3000 decodes back to itself', () => {
  for (let n = 1; n <= 3000; n++) assert.equal(decode(buildTrace(n).result), n, `column ${n}`)
})

test('rejects values outside 1 to 2147483647 and non-numeric text', () => {
  assert.throws(() => parseInput('0'), /1 to 2147483647/)
  assert.throws(() => parseInput('2147483648'), /1 to 2147483647/)
  assert.throws(() => parseInput('-3'), /1 to 2147483647/)
  assert.throws(() => parseInput('abc'), /1 to 2147483647/)
  assert.equal(parseInput(' 28 '), 28)
})

test('frames name known phases, existing pseudocode lines, and carry complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 26, 27, 701, 1829]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).title, run.result)
    // Each snapshot's letters are its own copy: later writes never change earlier frames.
    const lengths = run.frames.map(frame => frame.letters.length)
    for (let i = 1; i < lengths.length; i++) assert.ok(lengths[i] >= lengths[i - 1], `frame ${i} shrank`)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(701).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [1, 2, 26, 27, 52, 703, 18278, 2147483647]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): convert_to_title(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) {
    const expected = n <= 18278 ? oracle(n) : 'FXSHRXW'
    assert.equal(results[String(n)], expected, `column ${n}`)
  }
})
