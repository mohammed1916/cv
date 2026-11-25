import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, countRecords, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every record over {P, A, L} (3^n strings) and filter.
function bruteForce(n) {
  let count = 0
  const letters = ['P', 'A', 'L']
  const total = 3 ** n
  for (let code = 0; code < total; code++) {
    let x = code
    let s = ''
    for (let i = 0; i < n; i++) { s += letters[x % 3]; x = Math.floor(x / 3) }
    const absences = [...s].filter(c => c === 'A').length
    if (absences < 2 && !s.includes('LLL')) count++
  }
  return count
}

test('solver matches the brute-force enumeration for n = 1..8', () => {
  for (let n = 1; n <= 8; n++) {
    assert.equal(countRecords(n), bruteForce(n) % 1000000007, `n=${n}`)
  }
})

test('traced result equals the solver and the oracle on the authored presets', () => {
  for (const n of [1, 2, 3, 9, 14]) {
    const run = buildTrace(parseInput(String(n)))
    assert.equal(run.result, countRecords(n), `n=${n}`)
    if (n <= 8) assert.equal(run.result, bruteForce(n) % 1000000007, `n=${n}`)
  }
})

test('input validation: official range and the labelled visual cap', () => {
  assert.throws(() => parseInput('0'), /1 <= n <= 100000/)
  assert.throws(() => parseInput('abc'), /positive integer/)
  assert.throws(() => parseInput('41'), /Visual limit/)
  assert.equal(parseInput('40'), 40)
})

test('frames name known phases and pseudocode lines, and every result matches', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 3, 9, 14]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    for (const frame of run.frames) assert.ok(frame.dp.every(row => row.length === 3))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(3).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the solver for small, boundary and large n', () => {
  const inputs = [1, 2, 3, 9, 14, 100, 1000, 100000]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): checkRecord(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.equal(results[String(n)], countRecords(n), `n=${n}`)
})
