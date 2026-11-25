import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every 2^a * 3^b * 5^c up to the 32-bit limit; those are the ugly numbers.
const LIMIT = 2 ** 31 - 1
const UGLY = new Set()
for (let a = 1; 2 ** a <= LIMIT; a++) {
  for (let b = 0; 2 ** a * 3 ** b <= LIMIT; b++) {
    for (let c = 0; 2 ** a * 3 ** b * 5 ** c <= LIMIT; c++) UGLY.add(2 ** a * 3 ** b * 5 ** c)
  }
}
for (let a = 0; 3 ** a <= LIMIT; a++) {
  for (let c = 0; 3 ** a * 5 ** c <= LIMIT; c++) UGLY.add(3 ** a * 5 ** c)
}
UGLY.add(1)
for (let c = 1; 5 ** c <= LIMIT; c++) UGLY.add(5 ** c)
const oracle = n => n >= 1 && UGLY.has(n)

test('every integer from 1 to 2000 and every enumerated ugly number match the oracle', () => {
  for (let n = 1; n <= 2000; n++) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
  for (const n of [...UGLY].slice(0, 400)) {
    assert.equal(buildTrace(parseInput(String(n))).result, true, `ugly n=${n}`)
  }
})

test('zero, negatives and large non-ugly values are rejected by the trace', () => {
  for (const n of [0, -1, -30, 2 ** 31 - 1, 1000000007, 2 ** 30 + 1]) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('accepts a one-item array and rejects malformed input', () => {
  assert.equal(parseInput('[540]'), 540)
  assert.throws(() => parseInput('abc'), /integer/)
  assert.throws(() => parseInput('[1, 2]'), /one-item/)
  assert.throws(() => parseInput('1.5'), /integer/)
  assert.throws(() => parseInput(String(2 ** 31)), /32-bit/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [540, 154, 1, 0, -30]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.ok(last.phase === 'done' || last.phase === 'reject', `n=${n} ends in ${last.phase}`)
    assert.equal(last.output, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set([540, 154, 1, 0].flatMap(n => buildTrace(n).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...Array.from({ length: 300 }, (_, index) => index - 5), 540, 154, 2 ** 31 - 1, -(2 ** 31), 1000000007]
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_ugly(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((n, index) => assert.equal(results[index], oracle(n), `n=${n}`))
})
