import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort the decimal strings as text, then convert back to numbers.
const oracle = n => Array.from({ length: n }, (_, k) => String(k + 1)).sort().map(Number)

test('every n from 1 to 200 matches the sorted-text oracle', () => {
  for (let n = 1; n <= 200; n++) {
    const run = buildTrace(parseInput(String(n)))
    assert.deepEqual(run.result, oracle(n), `n=${n}`)
  }
})

test('input parsing enforces n >= 1 and the visual limit', () => {
  assert.equal(parseInput('137'), 137)
  assert.throws(() => parseInput('0'), /at least 1/)
  assert.throws(() => parseInput('-3'), /whole number/)
  assert.throws(() => parseInput('1.5'), /whole number/)
  assert.throws(() => parseInput('201'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; result snapshots grow monotonically', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 9, 10, 12, 100, 137]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'complete')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.result.length >= previous, `n=${n}`)
      previous = frame.result.length
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(12).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary n', () => {
  const inputs = [1, 2, 9, 10, 12, 13, 100, 137, 200]
  const script = `${python}\nimport json,sys\nprint(json.dumps({n: lexical_order(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.deepEqual(results[n], oracle(n), `n=${n}`)
})
