import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: closed form k(k+1)/2 <= n, using the square root and an integer correction.
function oracle(n) {
  let k = Math.floor((Math.sqrt(8 * n + 1) - 1) / 2)
  while ((k + 1) * (k + 2) / 2 <= n) k++
  while (k * (k + 1) / 2 > n) k--
  return k
}

test('trace result matches the closed-form oracle for every n from 0 to 300 and for boundary values', () => {
  const values = [...Array(301).keys(), 1000, 2 ** 31 - 2, 2 ** 31 - 1]
  for (const n of values) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('rejects non-numeric and out-of-range input', () => {
  assert.throws(() => parseInput('abc'), /whole number/)
  assert.throws(() => parseInput(String(2 ** 31)), /at most 2\^31/)
})

test('frames name known phases and existing lines, and the final frame is done', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [0, 1, 5, 8, 78, 77]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.stairs, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(83).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [0, 1, 2, 3, 5, 8, 77, 78, 83, 1000, 2 ** 31 - 1]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): arrange_coins(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.equal(results[String(n)], oracle(n), `n=${n}`)
})
