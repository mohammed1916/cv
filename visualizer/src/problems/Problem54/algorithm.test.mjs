import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: walk the grid, turning clockwise whenever the next cell is outside or already visited.
function oracle(matrix) {
  const rows = matrix.length
  if (rows === 0 || matrix[0].length === 0) return []
  const cols = matrix[0].length
  const seen = Array.from({ length: rows }, () => Array(cols).fill(false))
  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  const out = []
  let row = 0
  let col = 0
  let dir = 0
  for (let step = 0; step < rows * cols; step++) {
    out.push(matrix[row][col])
    seen[row][col] = true
    const nextRow = row + directions[dir][0]
    const nextCol = col + directions[dir][1]
    if (nextRow < 0 || nextRow >= rows || nextCol < 0 || nextCol >= cols || seen[nextRow][nextCol]) {
      dir = (dir + 1) % 4
    }
    row += directions[dir][0]
    col += directions[dir][1]
  }
  return out
}

function randomMatrix(seed, rows, cols) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state }
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => (next() % 201) - 100))
}

test('spiral order matches the wall-following oracle on fixed shapes', () => {
  const shapes = [
    [[1]],
    [[1, 2, 3, 4, 5]],
    [[1], [2], [3], [4]],
    [[1, 2], [3, 4]],
    [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
    [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [11, 12, 13, 14, 15], [16, 17, 18, 19, 20]],
    [[1, 2, 3], [4, 5, 6]],
    [[1, 2], [3, 4], [5, 6], [7, 8]],
  ]
  for (const matrix of shapes) {
    assert.deepEqual(buildTrace(matrix).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('random rectangles from 1 by 1 up to 10 by 10 match the oracle', () => {
  let seed = 1
  for (let rows = 1; rows <= 10; rows++) {
    for (let cols = 1; cols <= 10; cols++) {
      seed += 1
      const matrix = randomMatrix(seed, rows, cols)
      assert.deepEqual(buildTrace(matrix).result, oracle(matrix), `${rows}x${cols} seed=${seed}`)
    }
  }
})

test('no cell is visited twice, and every cell is visited once', () => {
  const matrix = randomMatrix(42, 6, 7)
  const run = buildTrace(matrix)
  const last = run.frames.at(-1)
  const keys = last.visited.map(([row, col]) => `${row},${col}`)
  assert.equal(new Set(keys).size, 6 * 7)
  assert.equal(keys.length, 6 * 7)
})

test('rejects non-rectangular, oversized, or out-of-range input', () => {
  assert.throws(() => parseInput('[[1,2],[3]]'), /same length/)
  assert.throws(() => parseInput('[1,2,3]'), /2D array/)
  assert.throws(() => parseInput(`[${Array(11).fill('[1]').join(',')}]`), /10 rows/)
  assert.throws(() => parseInput('[[101]]'), /-100 to 100/)
  assert.throws(() => parseInput('[[1.5]]'), /-100 to 100/)
  assert.deepEqual(parseInput('[]'), [])
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the full result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const matrix of [[], [[7]], [[1, 2, 3], [4, 5, 6], [7, 8, 9]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(matrix))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([[1, 2, 3], [4, 5, 6], [7, 8, 9]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[], [[1]], [[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10], [11, 12, 13, 14, 15], [16, 17, 18, 19, 20]], randomMatrix(9, 3, 8), randomMatrix(10, 7, 2)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([spiral_order(m) for m in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((matrix, index) => assert.deepEqual(results[index], oracle(matrix), JSON.stringify(matrix)))
})
