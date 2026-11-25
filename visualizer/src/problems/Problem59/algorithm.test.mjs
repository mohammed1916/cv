import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: walk one step at a time, turning clockwise whenever the next cell is outside
// the grid or already written. This does not use the boundary bookkeeping of the solver.
function oracle(n) {
  const grid = Array.from({ length: n }, () => Array(n).fill(0))
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  let [r, c, d] = [0, 0, 0]
  for (let value = 1; value <= n * n; value++) {
    grid[r][c] = value
    const inside = (rr, cc) => rr >= 0 && rr < n && cc >= 0 && cc < n && grid[rr][cc] === 0
    if (!inside(r + dirs[d][0], c + dirs[d][1])) d = (d + 1) % 4
    r += dirs[d][0]
    c += dirs[d][1]
  }
  return grid
}

test('final matrix matches the direction-walk oracle for every n from 1 to 20', () => {
  for (let n = 1; n <= 20; n++) {
    assert.deepEqual(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('authored presets agree with the oracle', () => {
  for (const n of [5, 1, 2, 6]) assert.deepEqual(buildTrace(parseInput(String(n))).result, oracle(n))
})

test('rejects values outside the official range and non-integers', () => {
  assert.throws(() => parseInput('0'), /between 1 and 20/)
  assert.throws(() => parseInput('21'), /between 1 and 20/)
  assert.throws(() => parseInput('2.5'), /integer/)
  assert.throws(() => parseInput('abc'), /integer/)
  assert.equal(parseInput('"4"'), 4)
})

test('each fill frame writes exactly one new value and snapshots do not alias', () => {
  const run = buildTrace(4)
  const fills = run.frames.filter(frame => frame.cell)
  assert.equal(fills.length, 16)
  fills.forEach((frame, index) => {
    const [row, col] = frame.cell
    assert.equal(frame.matrix[row][col], index + 1)
  })
  // The first frame still shows an empty grid even though later frames are filled.
  assert.ok(run.frames[0].matrix.flat().every(value => value === 0))
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 5]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.deepEqual(run.frames.at(-1).matrix, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(3).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle for n from 1 to 8', () => {
  const ns = [1, 2, 3, 4, 5, 6, 7, 8]
  const script = `${python}\nimport json,sys\nprint(json.dumps({n: generate_matrix(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(ns)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const n of ns) assert.deepEqual(results[n], oracle(n), `n=${n}`)
})
