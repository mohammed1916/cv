import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: Binet's closed form, rounded. Exact in double precision for n <= 70.
function oracle(n) {
  const sqrt5 = Math.sqrt(5)
  const phi = (1 + sqrt5) / 2
  const psi = (1 - sqrt5) / 2
  return Math.round((phi ** n - psi ** n) / sqrt5)
}

test('every n from 0 to 30 matches Binet\'s closed form', () => {
  for (let n = 0; n <= 30; n++) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('rejects input outside the official range and non-integers', () => {
  assert.throws(() => parseInput('31'), /up to 30/)
  assert.throws(() => parseInput('-1'), /whole number/)
  assert.throws(() => parseInput('2.5'), /whole number/)
})

test('frames name known phases and existing lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 2, 5, 14, 30]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, oracle(n))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(9).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('frame table snapshots never contain later entries', () => {
  const run = buildTrace(6)
  run.frames.forEach(frame => {
    if (frame.phase === 'compute') assert.equal(frame.dp.length, frame.i + 1)
  })
})

test('Python solution agrees with the oracle for n = 0..30', () => {
  const script = `${python}\nimport json\nprint(json.dumps([fib(n) for n in range(31)]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const values = JSON.parse(out)
  values.forEach((value, n) => assert.equal(value, oracle(n), `n=${n}`))
})
