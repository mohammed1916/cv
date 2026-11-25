import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: test every person as the celebrity directly against the matrix.
function oracle(matrix) {
  const n = matrix.length
  const found = []
  for (let c = 0; c < n; c++) {
    let ok = true
    for (let p = 0; p < n; p++) {
      if (p === c) continue
      if (matrix[c][p] === 1 || matrix[p][c] === 0) { ok = false; break }
    }
    if (ok) found.push(c)
  }
  assert.ok(found.length <= 1, 'at most one celebrity can exist')
  return found.length === 1 ? found[0] : -1
}

// Every matrix with a zero diagonal for n = 1..4 (off-diagonal bits enumerated).
function allMatrices(n) {
  const cells = []
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b) cells.push([a, b])
  const out = []
  for (let mask = 0; mask < 2 ** cells.length; mask++) {
    const matrix = Array.from({ length: n }, () => new Array(n).fill(0))
    cells.forEach(([a, b], bit) => { matrix[a][b] = (mask >> bit) & 1 })
    out.push(matrix)
  }
  return out
}

test('exhaustive matrices with n <= 4 match the direct oracle', () => {
  for (let n = 1; n <= 4; n++) {
    for (const matrix of allMatrices(n)) {
      assert.equal(buildTrace(matrix).result, oracle(matrix), JSON.stringify(matrix))
    }
  }
})

test('seeded random matrices up to n = 8 match the oracle, including planted celebrities', () => {
  let seed = 277
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff }
  for (let trial = 0; trial < 300; trial++) {
    const n = 1 + Math.floor(next() * 8)
    const matrix = Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b) => (a === b ? 0 : (next() < 0.5 ? 1 : 0))))
    if (trial % 3 === 0) {
      const c = Math.floor(next() * n)
      for (let p = 0; p < n; p++) { if (p !== c) { matrix[c][p] = 0; matrix[p][c] = 1 } }
    }
    assert.equal(buildTrace(matrix).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('rejects non-square, non-binary and malformed input', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('[[0,1],[0]]'), /square/)
  assert.throws(() => parseInput('[[0,2],[0,0]]'), /0 or 1/)
  assert.deepEqual(parseInput('[[0,1],[0,0]]'), [[0, 1], [0, 0]])
})

test('frames name known phases and lines, and the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const matrices = [[[0]], [[0, 1, 1, 0], [0, 0, 1, 1], [0, 0, 0, 0], [1, 0, 1, 0]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]]]
  for (const matrix of matrices) {
    const run = assertWorkspaceRun(algorithm, buildTrace(matrix))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.output, run.result)
    assert.equal(last.calls, run.frames.reduce((sum, frame) => sum + frame.asked.length, 0), 'every oracle call is recorded in exactly one frame')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([[0, 1], [0, 0]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...allMatrices(1), ...allMatrices(2), ...allMatrices(3), ...allMatrices(4).slice(0, 500)]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nres=[]\nfor M in cases:\n    knows=lambda a,b,M=M: M[a][b]==1\n    res.append(find_celebrity(len(M)))\nprint(json.dumps(res))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((matrix, index) => assert.equal(results[index], oracle(matrix), JSON.stringify(matrix)))
})
