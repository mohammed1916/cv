import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: cell (i, j) of the r x c result is the element whose linear index is i * c + j,
// found by converting that index back to (row, column) in the original m x n matrix.
function oracle(mat, r, c) {
  const m = mat.length
  const n = mat[0].length
  if (m * n !== r * c) return mat.map(row => [...row])
  return Array.from({ length: r }, (_, i) => Array.from({ length: c }, (_, j) => {
    const k = i * c + j
    return mat[Math.floor(k / n)][k % n]
  }))
}

// Seeded random matrices and shapes.
function seededCases(count) {
  let seed = 566
  const next = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
  const cases = []
  for (let t = 0; t < count; t++) {
    const m = 1 + Math.floor(next() * 4)
    const n = 1 + Math.floor(next() * 4)
    const mat = Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(next() * 41) - 20))
    const cells = m * n
    // Choose r and c so the shape is valid about half of the time.
    const r = next() < 0.5 ? (cells % 2 === 0 ? 2 : 1) : 1 + Math.floor(next() * 4)
    const c = next() < 0.5 && cells % r === 0 ? cells / r : 1 + Math.floor(next() * 4)
    cases.push({ mat, r, c })
  }
  return cases
}

test('hand-checked example: 2x2 [[1,2],[3,4]] to 1x4 gives [[1,2,3,4]]', () => {
  assert.deepEqual(buildTrace(parseInput('{"mat":[[1,2],[3,4]],"r":1,"c":4}')).result, [[1, 2, 3, 4]])
})

test('incompatible shapes return the original matrix', () => {
  const mat = [[3, 7, 11], [15, 19, 23]]
  assert.deepEqual(buildTrace(parseInput(JSON.stringify({ mat, r: 4, c: 2 }))).result, mat)
  assert.deepEqual(oracle(mat, 4, 2), mat)
})

test('seeded random cases match the independent oracle', () => {
  for (const { mat, r, c } of seededCases(300)) {
    const run = buildTrace({ mat, r, c })
    assert.deepEqual(run.result, oracle(mat, r, c), `mat=${JSON.stringify(mat)} r=${r} c=${c}`)
  }
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const texts = [
    '{"mat":[[1,2],[3,4]],"r":1,"c":4}',
    '{"mat":[[3,7,11],[15,19,23]],"r":4,"c":2}',
    '{"mat":[[4,8],[12,16]],"r":2,"c":2}',
  ]
  for (const text of texts) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"mat":[[1,2],[3,4]],"r":1,"c":4}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput rejects bad shapes and values', () => {
  assert.throws(() => parseInput('[1,2]'), /JSON object/)
  assert.throws(() => parseInput('{"mat":[[1,2],[3]],"r":1,"c":3}'), /rectangular/)
  assert.throws(() => parseInput('{"mat":[[1.5]],"r":1,"c":1}'), /integers/)
  assert.throws(() => parseInput('{"mat":[[1]],"r":0,"c":1}'), /from 1 to 300/)
  const wide = Array.from({ length: 6 }, () => [1, 2, 3, 4, 5, 6, 7])
  assert.throws(() => parseInput(JSON.stringify({ mat: wide, r: 7, c: 6 })), /Visual limit/)
})

test('Python solution agrees with the oracle (skipped when python3 is missing)', () => {
  const cases = seededCases(60)
  const harness = `${python}
import json, sys
cases = json.loads(sys.argv[1])
print(json.dumps([Solution().matrixReshape(c['mat'], c['r'], c['c']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', harness, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((item, index) => assert.deepEqual(results[index], oracle(item.mat, item.r, item.c), `case ${index}`))
})
