import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the defining rule. A string is magical when the lengths of its
// maximal runs, read in order, reproduce the string's own digits (complete runs only,
// because the last run in a finite prefix may continue past the prefix).
function obeysDefinition(s) {
  if (s[0] !== 1) return false
  const runs = []
  for (let k = 0; k < s.length;) {
    let end = k
    while (end < s.length && s[end] === s[k]) end++
    runs.push(end - k)
    k = end
  }
  for (let j = 0; j < runs.length - 1; j++) {
    if (runs[j] !== s[j]) return false
  }
  return s.every(value => value === 1 || value === 2)
}

function oracleOnes(n, s) {
  assert.ok(s.length >= n, `prefix too short for n=${n}`)
  assert.ok(obeysDefinition(s), `generated string violates the definition for n=${n}`)
  return s.slice(0, n).filter(value => value === 1).length
}

test('the generated string obeys the defining rule and the answer matches its prefix count', () => {
  for (let n = 0; n <= 300; n++) {
    const run = buildTrace(parseInput(String(n)))
    const s = run.frames.at(-1).s
    assert.equal(run.result, oracleOnes(n, s), `n=${n}`)
  }
})

test('rejects non-numeric input and values above the cached official range', () => {
  assert.throws(() => parseInput('abc'), /whole number/)
  assert.throws(() => parseInput('-3'), /whole number/)
  assert.throws(() => parseInput('100001'), /at most 100000/)
})

test('frames name known phases, existing pseudocode lines, and never reference later state', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 3, 4, 14, 37]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    // Each frame's string is a copy: an earlier frame is never longer than the final string.
    const finalLength = run.frames.at(-1).s.length
    run.frames.forEach((frame, index) => assert.ok(frame.s.length <= finalLength, `frame ${index}`))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(37).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [0, 1, 2, 3, 4, 6, 14, 37, 120, 300]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): magical_string(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) {
    const s = buildTrace(n).frames.at(-1).s
    assert.equal(results[String(n)], oracleOnes(n, s), `n=${n}`)
  }
})
