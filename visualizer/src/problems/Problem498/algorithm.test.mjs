import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { phases, code, python, pythonLineMap, parseInput, buildTrace } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/diagonal-traverse.js'

// Independent oracle: sort every cell by its diagonal index, then by row.
// Even diagonals list the bottom row first (up-right walk); odd diagonals list the top row first.
function oracle(mat) {
  if (mat.length === 0) return []
  const m = mat.length
  const n = mat[0].length
  const cells = []
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) cells.push({ r, c, d: r + c })
  cells.sort((a, b) => a.d - b.d || (a.d % 2 === 0 ? b.r - a.r : a.r - b.r))
  return cells.map(({ r, c }) => mat[r][c])
}

// Deterministic pseudo-random matrices so failures are reproducible.
function seeded(seed) {
  let state = seed
  return () => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomMatrix(random, rows, cols) {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => Math.floor(random() * 41) - 20))
}

test('authored presets and random matrices match the diagonal-sort oracle', () => {
  for (const preset of presets) {
    const run = buildTrace(parseInput(JSON.stringify(preset.mat)))
    assert.deepEqual(run.result, oracle(preset.mat), preset.label)
  }
  const random = seeded(498)
  for (let trial = 0; trial < 300; trial++) {
    const rows = 1 + Math.floor(random() * 6)
    const cols = 1 + Math.floor(random() * 6)
    const mat = randomMatrix(random, rows, cols)
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(mat))).result, oracle(mat), JSON.stringify(mat))
  }
})

test('rejects malformed, ragged, oversized and out-of-range matrices', () => {
  assert.throws(() => parseInput('not json'), /JSON rows/)
  assert.throws(() => parseInput('[1,2,3]'), /array of rows/)
  assert.throws(() => parseInput('[[1,2],[3]]'), /same number of columns/)
  assert.throws(() => parseInput('[[]]'), /at least one column/)
  assert.throws(() => parseInput('[[1.5]]'), /integer/)
  assert.throws(() => parseInput('[[100001]]'), /between -10\^5 and 10\^5/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 101 }, () => Array(101).fill(0)))), /10\^4 cells/)
})

test('every frame uses a known phase and names an existing pseudocode line', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[]', '[[5]]', '[[1,2,3],[4,5,6],[7,8,9]]', '[[1,2],[3,4],[5,6]]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    // Each snapshot holds only the values appended so far: a prefix of the final result.
    for (const frame of run.frames) {
      assert.deepEqual(frame.result, run.result.slice(0, frame.result.length), `prefix at ${frame.message}`)
    }
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[[1,2],[3,4]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative matrices', () => {
  const inputs = [[], [[5]], [[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10]], [[1], [2], [3], [4]]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_diagonal_order(m) for m in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((mat, index) => assert.deepEqual(results[index], oracle(mat), JSON.stringify(mat)))
})
