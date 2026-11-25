import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a cell becomes 0 exactly when its row or its column holds an original zero.
// Checked cell by cell by scanning the original grid again, without sets.
function oracle(grid) {
  return grid.map((row, r) => row.map((value, c) => {
    const rowHasZero = grid[r].includes(0)
    const colHasZero = grid.some(other => other[c] === 0)
    return rowHasZero || colHasZero ? 0 : value
  }))
}

const SAMPLES = [
  [[1, 1, 1], [1, 0, 1], [1, 1, 1]],
  [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]],
  [[1, 2, 3, 4], [5, 0, 7, 8], [9, 10, 11, 12]],
  [[4, 7, 0, 9, 2], [3, 5, 8, 6, 1], [0, 2, 4, 7, 3], [8, 6, 5, 0, 4]],
  [[2, 4, 6], [8, 10, 12]],
  [[0, 0], [0, 0]],
  [[0, 4, 7], [3, 5, 8], [6, 9, 2]],
  [[3, 0, 7, 9]],
  [[5]],
  [[0]],
  [[-1, 0], [2147483647, -2147483648]],
]

test('sample grids match the per-cell oracle, and the input grid is not modified', () => {
  for (const grid of SAMPLES) {
    const copy = grid.map(row => [...row])
    const run = buildTrace(parseInput(JSON.stringify(grid)))
    assert.deepEqual(run.result, oracle(copy), JSON.stringify(grid))
    assert.deepEqual(grid, copy)
  }
})

test('deterministic random grids match the oracle', () => {
  let seed = 3
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff)
  for (let trial = 0; trial < 300; trial++) {
    const rows = 1 + (next() % 6)
    const cols = 1 + (next() % 6)
    const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (next() % 4 === 0 ? 0 : 1 + (next() % 9))))
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(grid))).result, oracle(grid), JSON.stringify(grid))
  }
})

test('rejects malformed grids and values', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[[1,2],[3]]'), /same length/)
  assert.throws(() => parseInput('[[1.5]]'), /integers/)
  assert.throws(() => parseInput('[["a"]]'), /integers/)
})

test('the visual cap is reported as a visual limit, not a solver limit', () => {
  const big = Array.from({ length: 30 }, () => Array.from({ length: 30 }, () => 1))
  const parsed = parseInput(JSON.stringify(big))
  assert.throws(() => buildTrace(parsed), /Visual limit/)
})

test('frames use known phases and valid lines, and the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const grid of SAMPLES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(grid))))
    assert.deepEqual(run.frames.at(-1).matrix, run.result)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput('[[1,0],[1,1]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([set_zeroes(g) for g in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(SAMPLES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  SAMPLES.forEach((grid, index) => assert.deepEqual(results[index], oracle(grid), JSON.stringify(grid)))
})
