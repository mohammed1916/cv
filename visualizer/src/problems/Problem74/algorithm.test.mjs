import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: flatten the grid and scan every cell (no binary search).
function oracle(matrix, target) {
  return matrix.flat().includes(target)
}

const GRID = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]
const CASES = [
  [GRID, 3], [GRID, 13], [GRID, 1], [GRID, 60], [GRID, 61], [GRID, -5], [GRID, 34], [GRID, 2],
  [[[7]], 7], [[[7]], 8], [[[1, 2]], 2], [[[1], [3], [5]], 4], [[[1], [3], [5]], 5],
]

function toText(matrix, target) {
  return `${JSON.stringify(matrix)}\n${target}`
}

test('sample cases match the flat-scan oracle', () => {
  for (const [matrix, target] of CASES) {
    assert.equal(buildTrace(parseInput(toText(matrix, target))).result, oracle(matrix, target), `${target}`)
  }
})

test('random sorted grids match the oracle, including targets between and outside values', () => {
  let seed = 5
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff)
  for (let trial = 0; trial < 300; trial++) {
    const rows = 1 + (next() % 5)
    const cols = 1 + (next() % 5)
    const values = []
    let current = -20
    for (let k = 0; k < rows * cols; k++) {
      current += 1 + (next() % 4)
      values.push(current)
    }
    const matrix = Array.from({ length: rows }, (_, r) => values.slice(r * cols, r * cols + cols))
    const target = (next() % (current + 30)) - 25
    assert.equal(buildTrace(parseInput(toText(matrix, target))).result, oracle(matrix, target), `${JSON.stringify(matrix)} ${target}`)
  }
})

test('the trace never probes outside the matrix', () => {
  const run = buildTrace(parseInput(toText(GRID, 34)))
  for (const frame of run.frames) {
    if (frame.mid >= 0) {
      assert.ok(frame.r >= 0 && frame.r < GRID.length && frame.c >= 0 && frame.c < GRID[0].length)
      assert.equal(frame.value, GRID[frame.r][frame.c])
    }
  }
})

test('rejects unsorted grids, bad shapes and out-of-range targets', () => {
  assert.throws(() => parseInput(toText([[1, 5], [4, 9]], 4)), /sorted/)
  assert.throws(() => parseInput(toText([[1, 2], [3]], 1)), /same length/)
  assert.throws(() => parseInput(toText([[1, 2]], 20000)), /target/)
  assert.throws(() => parseInput('[[1]]'), /Enter the matrix/)
})

test('frames use known phases and valid lines, and the final frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [matrix, target] of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(toText(matrix, target))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, run.result ? 'found' : 'not_found')
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(toText(GRID, 60))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([search_matrix(m, t) for m, t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach(([matrix, target], index) => assert.equal(results[index], oracle(matrix, target), `${target}`))
})
