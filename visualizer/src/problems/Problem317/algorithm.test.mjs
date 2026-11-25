import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: from every empty cell, walk over empty land and record the distance to each
// building it reaches. A cell counts only if all buildings are reached. This starts from the cells,
// not the buildings, so it is a different formulation from the solver.
function oracle(grid) {
  const m = grid.length
  const n = grid[0].length
  const buildings = []
  grid.forEach((row, r) => row.forEach((v, c) => { if (v === 1) buildings.push([r, c]) }))
  let best = -1
  for (let r = 0; r < m; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (grid[r][c] !== 0) continue
      const dist = Array.from({ length: m }, () => Array(n).fill(-1))
      dist[r][c] = 0
      const queue = [[r, c]]
      for (let h = 0; h < queue.length; h += 1) {
        const [cr, cc] = queue[h]
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = cr + dr
          const nc = cc + dc
          if (nr >= 0 && nr < m && nc >= 0 && nc < n && dist[nr][nc] === -1 && grid[nr][nc] !== 2) {
            dist[nr][nc] = dist[cr][cc] + 1
            if (grid[nr][nc] === 0) queue.push([nr, nc])
          }
        }
      }
      if (buildings.every(([br, bc]) => dist[br][bc] !== -1)) {
        const total = buildings.reduce((sum, [br, bc]) => sum + dist[br][bc], 0)
        if (best === -1 || total < best) best = total
      }
    }
  }
  return best
}

const GRIDS = [
  [[1]],
  [[1, 0, 2, 0, 1]],
  [[1, 0, 0, 2, 0], [0, 0, 0, 0, 1], [0, 2, 0, 0, 0], [0, 0, 1, 0, 0]],
  [[1, 2, 0], [2, 2, 2], [0, 2, 1]],
  [[1, 0], [0, 1]],
  [[1, 0, 1], [2, 2, 2], [0, 1, 0]],
]

test('hand-picked grids match the cell-first oracle', () => {
  for (const grid of GRIDS) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ grid }))).result, oracle(grid), JSON.stringify(grid))
  }
})

test('random small grids match the cell-first oracle', () => {
  let state = 317
  const random = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
  for (let trial = 0; trial < 150; trial += 1) {
    const m = 1 + Math.floor(random() * 5)
    const n = 1 + Math.floor(random() * 5)
    const grid = Array.from({ length: m }, () => Array.from({ length: n }, () => {
      const roll = random()
      return roll < 0.4 ? 0 : roll < 0.75 ? 1 : 2
    }))
    if (!grid.some(row => row.includes(1))) grid[0][0] = 1
    assert.equal(buildTrace({ grid }).result, oracle(grid), JSON.stringify(grid))
  }
})

test('rejects malformed grids, values outside 0/1/2, and grids with no building', () => {
  assert.throws(() => parseInput('{"grid": [[0, 3]]}'), /0 empty, 1 building/)
  assert.throws(() => parseInput('{"grid": [[1, 0], [1]]}'), /rectangular/)
  assert.throws(() => parseInput('{"grid": [[0, 0]]}'), /at least one building/)
})

test('frames use known phases, valid pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ grid: GRIDS[2] }))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).best, run.result)
})

test('every pseudocode line used by a frame maps to a Python line that exists', () => {
  const pythonLines = python.split('\n').length
  const used = new Set(buildTrace({ grid: GRIDS[3] }).frames.map(frame => frame.activeLine))
  for (const line of used) {
    assert.ok(pythonLineMap[line], `missing map for line ${line}`)
    assert.ok(pythonLineMap[line] <= pythonLines, `line ${line} maps past the Python source`)
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = GRIDS
  const script = `${python}\nimport json,sys\nprint(json.dumps([shortest_distance(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((grid, index) => assert.equal(results[index], oracle(grid), JSON.stringify(grid)))
})
