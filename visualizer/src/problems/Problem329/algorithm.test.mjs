import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: process cells from largest to smallest value. A cell's length is one more
// than the best length among its strictly larger neighbours, which are always already computed.
function oracle(matrix) {
  const rows = matrix.length
  const cols = matrix[0].length
  const cells = []
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push([r, c])
  cells.sort((a, b) => matrix[b[0]][b[1]] - matrix[a[0]][a[1]])
  const length = matrix.map(row => row.map(() => 1))
  for (const [r, c] of cells) {
    for (const [nr, nc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
      if (matrix[nr][nc] > matrix[r][c]) length[r][c] = Math.max(length[r][c], 1 + length[nr][nc])
    }
  }
  return Math.max(...length.flat())
}

function random(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const fixed = [
  [[9, 9, 4], [6, 6, 8], [2, 1, 1]],
  [[3, 4, 5], [3, 2, 6], [2, 2, 1]],
  [[6, 6, 6], [6, 6, 6]],
  [[2, 5, 3, 7, 9]],
  [[17]],
  [[4, 5, 6, 7], [3, 12, 11, 8], [2, 13, 10, 9], [1, 14, 15, 16]],
]

test('fixed and seeded random grids match the largest-first DP oracle', () => {
  const next = random(23)
  const cases = [...fixed]
  for (let n = 0; n < 300; n++) {
    const rows = 1 + Math.floor(next() * 6)
    const cols = 1 + Math.floor(next() * 6)
    const top = 1 + Math.floor(next() * 12)
    cases.push(Array.from({ length: rows }, () => Array.from({ length: cols }, () => Math.floor(next() * top))))
  }
  for (const matrix of cases) {
    assert.equal(buildTrace(matrix).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('parseInput checks shape, verified official bounds and the visual limit', () => {
  assert.throws(() => parseInput('[]'), /rows/)
  assert.throws(() => parseInput('[[]]'), /nonzero/)
  assert.throws(() => parseInput('[[1,2],[3]]'), /same, nonzero/)
  assert.throws(() => parseInput('[[-1]]'), /0 to 2\^31/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 9 }, () => [1]))), /Visual limit/)
  assert.deepEqual(parseInput('{"matrix":[[1,2]]}'), [[1, 2]])
})

test('frames name known phases and existing pseudocode lines; memo snapshots are copies', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const matrix of [fixed[0], fixed[2], fixed[5]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(matrix))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).length, run.result)
    const bests = run.frames.map(frame => frame.best)
    assert.deepEqual(bests, [...bests].sort((a, b) => a - b), 'global best never decreases')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(fixed[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on fixed and random grids', () => {
  const next = random(29)
  const cases = [...fixed]
  for (let n = 0; n < 120; n++) {
    const rows = 1 + Math.floor(next() * 6)
    const cols = 1 + Math.floor(next() * 6)
    cases.push(Array.from({ length: rows }, () => Array.from({ length: cols }, () => Math.floor(next() * 10))))
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([longest_increasing_path(m) for m in json.load(sys.stdin)]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script], { input: JSON.stringify(cases), encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((matrix, index) => assert.equal(results[index], oracle(matrix), JSON.stringify(matrix)))
})
