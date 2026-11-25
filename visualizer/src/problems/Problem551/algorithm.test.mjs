import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solveAttendance, code, python, pythonLineMap, phases, VISUAL_LIMIT, MOD } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Oracle 1 (brute force, small n): enumerate every P/A/L string and keep those with at most
// one A and no three consecutive L.
function bruteForce(n) {
  const letters = ['P', 'A', 'L']
  let count = 0
  const total = 3 ** n
  for (let code = 0; code < total; code++) {
    let rest = code
    let s = ''
    for (let i = 0; i < n; i++) { s += letters[rest % 3]; rest = Math.floor(rest / 3) }
    if (/A.*A/.test(s) || /LLL/.test(s)) continue
    count++
  }
  return count
}

// Oracle 2 (closed form, any n): with no A, the valid strings f(m) follow the three-term recurrence
// f(m) = f(m-1) + f(m-2) + f(m-3). One A at position p splits the row into two A-free blocks
// that cannot share an L run, so the total is f(n) + sum over p of f(p) * f(n-1-p).
function closedForm(n) {
  const f = [1n, 2n, 4n]
  for (let m = 3; m <= n; m++) f.push(f[m - 1] + f[m - 2] + f[m - 3])
  let total = f[n]
  for (let p = 0; p < n; p++) total += f[p] * f[n - 1 - p]
  return Number(total % BigInt(MOD))
}

test('brute force and closed form agree for small n', () => {
  for (let n = 1; n <= 9; n++) {
    assert.equal(closedForm(n), bruteForce(n) % MOD, `n=${n}`)
  }
})

test('solver and trace match the closed form across the trace range and beyond', () => {
  for (let n = 1; n <= 60; n++) {
    assert.equal(solveAttendance(n), closedForm(n), `solver n=${n}`)
    if (n <= VISUAL_LIMIT) assert.equal(buildTrace(n).result, closedForm(n), `trace n=${n}`)
  }
  assert.equal(solveAttendance(100000), closedForm(100000), 'n=100000')
})

test('known presets: 2 days give 8 records, and the first forbidden triple is at 3 days', () => {
  assert.equal(solveAttendance(1), 3)
  assert.equal(solveAttendance(2), 8)
  assert.equal(solveAttendance(3), 19)
})

test('parser accepts whole numbers in the official range and rejects others', () => {
  assert.equal(parseInput('9'), 9)
  assert.throws(() => parseInput('0'), /between 1 and 100000/)
  assert.throws(() => parseInput('100001'), /between 1 and 100000/)
  assert.throws(() => parseInput('2.5'), /whole number/)
})

test('the trace is bounded by the labelled visual limit', () => {
  assert.throws(() => buildTrace(VISUAL_LIMIT + 1), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 9, 14]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.total, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(9).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the closed form', () => {
  const inputs = [1, 2, 3, 9, 14, 60, 1000, 100000]
  const script = `${python}\nimport json,sys\nprint(json.dumps([check_record(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((n, index) => assert.equal(results[index], closedForm(n), `n=${n}`))
})
