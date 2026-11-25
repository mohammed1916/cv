import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: add every cell inside the rectangle.
function oracle(matrix, row1, col1, row2, col2) {
  let total = 0
  for (let r = row1; r <= row2; r += 1) {
    for (let c = col1; c <= col2; c += 1) total += matrix[r][c]
  }
  return total
}

const PRESETS = [
  {
    matrix: [[3, -2, 7, 4, 9], [8, 1, -5, 6, 2], [4, 9, 3, -1, 7], [2, 5, 8, 4, -3]],
    row1: 1, col1: 1, row2: 3, col2: 3,
  },
  { matrix: [[2, 5, 8], [11, 14, 17]], row1: 0, col1: 0, row2: 1, col2: 2 },
  { matrix: [[4, 7], [9, 12]], row1: 1, col1: 0, row2: 1, col2: 0 },
  { matrix: [[3, 8, 13], [18, 23, 28]], row1: 0, col1: 0, row2: 0, col2: 2 },
]

test('every rectangle of several matrices matches the cell-by-cell oracle', () => {
  for (const { matrix } of PRESETS) {
    const m = matrix.length
    const n = matrix[0].length
    for (let row1 = 0; row1 < m; row1 += 1) for (let row2 = row1; row2 < m; row2 += 1) {
      for (let col1 = 0; col1 < n; col1 += 1) for (let col2 = col1; col2 < n; col2 += 1) {
        const run = buildTrace(parseInput(JSON.stringify({ matrix, row1, col1, row2, col2 })))
        assert.equal(run.result, oracle(matrix, row1, col1, row2, col2), `[${row1},${col1}]-[${row2},${col2}]`)
      }
    }
  }
})

test('rejects ragged matrices, out-of-range bounds and the visual cap', () => {
  assert.throws(() => parseInput('{"matrix":[[1,2],[3]]}'), /rectangular/)
  assert.throws(() => parseInput('{"matrix":[[1.5]]}'), /integers/)
  assert.throws(() => parseInput('{"matrix":[[1]],"row1":0,"col1":0,"row2":1,"col2":0}'), /row2 < m/)
  assert.throws(() => parseInput('{"matrix":[[1,2]],"row1":0,"col1":1,"row2":0,"col2":0}'), /col1 <= col2/)
  assert.throws(() => parseInput(JSON.stringify({ matrix: Array.from({ length: 13 }, () => [1]) })), /Visual limit/)
})

test('frames name known phases, existing pseudocode lines, and a final result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const queries = PRESETS.map(({ matrix, row1, col1, row2, col2 }) => ({ matrix, row1, col1, row2, col2 }))
  const script = `${python}\nimport json,sys\nprint(json.dumps([NumMatrix(q['matrix']).sumRegion(q['row1'], q['col1'], q['row2'], q['col2']) for q in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(queries)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), queries.map(q => oracle(q.matrix, q.row1, q.col1, q.row2, q.col2)))
})
