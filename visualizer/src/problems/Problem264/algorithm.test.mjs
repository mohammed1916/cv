import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every 2^a * 3^b * 5^c up to a bound that covers the 1690th term, sort, index.
const BOUND = 2125764000 * 2
const SORTED = []
for (let a = 0; 2 ** a <= BOUND; a++) {
  for (let b = 0; 2 ** a * 3 ** b <= BOUND; b++) {
    for (let c = 0; 2 ** a * 3 ** b * 5 ** c <= BOUND; c++) SORTED.push(2 ** a * 3 ** b * 5 ** c)
  }
}
SORTED.sort((x, y) => x - y)
const oracle = n => SORTED[n - 1]

const SAMPLE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 20, 24, 50, 100, 250, 500, 1000, 1407, 1690]

test('sampled n values match the sorted-enumeration oracle', () => {
  for (const n of SAMPLE) {
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
  for (let n = 1; n <= 60; n++) assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
})

test('rejects out-of-range and malformed input', () => {
  assert.throws(() => parseInput('0'), /from 1 to 1690/)
  assert.throws(() => parseInput('1691'), /from 1 to 1690/)
  assert.throws(() => parseInput('abc'), /integer/)
  assert.throws(() => parseInput('[1, 2]'), /one-item/)
  assert.equal(parseInput('[10]'), 10)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 10, 24, 300]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.output, run.result)
    // Snapshots are independent: each frame's sequence is no longer than the final one.
    run.frames.forEach((frame, index) => assert.ok(frame.ugly.length <= run.frames.at(-1).ugly.length, `frame ${index}`))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set([1, 10, 300].flatMap(n => buildTrace(n).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...SAMPLE, ...Array.from({ length: 40 }, (_, index) => index + 1)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([nth_ugly(n) for n in json.loads(sys.argv[1])]))`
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
