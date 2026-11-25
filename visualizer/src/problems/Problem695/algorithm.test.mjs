import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first search over each land component, returning the largest size.
function oracle(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const seen = grid.map(row => row.map(() => false))
  let best = 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== 1 || seen[r][c]) continue
      let size = 0
      const queue = [[r, c]]
      seen[r][c] = true
      while (queue.length) {
        const [y, x] = queue.shift()
        size++
        for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ny = y + dy
          const nx = x + dx
          if (ny >= 0 && ny < rows && nx >= 0 && nx < cols && grid[ny][nx] === 1 && !seen[ny][nx]) {
            seen[ny][nx] = true
            queue.push([ny, nx])
          }
        }
      }
      best = Math.max(best, size)
    }
  }
  return best
}

// Deterministic pseudo-random grids within the official size limits.
function makeGrid(seed, rows, cols) {
  let state = seed >>> 0
  const next = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296 }
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => (next() < 0.55 ? 1 : 0)))
}

test('largest island matches the breadth-first oracle on fixed and generated grids', () => {
  const fixed = [
    [[1]],
    [[0, 0, 0]],
    [[1, 1], [1, 1]],
    [[1, 0, 1], [0, 1, 0], [1, 0, 1]],
    [[1, 1, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 0, 0, 1], [1, 1, 1, 0, 1, 1], [0, 1, 0, 0, 0, 0]],
  ]
  for (const grid of fixed) assert.equal(buildTrace(parseInput(JSON.stringify(grid))).result, oracle(grid))
  for (let seed = 1; seed <= 60; seed++) {
    const grid = makeGrid(seed, 1 + (seed % 7), 1 + ((seed * 3) % 8))
    assert.equal(buildTrace(parseInput(JSON.stringify(grid))).result, oracle(grid), `seed=${seed}`)
  }
})

test('rejects input outside the official shape and constraints', () => {
  assert.throws(() => parseInput('[1,0]'), /2D array/)
  assert.throws(() => parseInput('[[1,0],[1]]'), /same length/)
  assert.throws(() => parseInput('[[1,2]]'), /0 \(water\) or 1/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 51 }, () => [1]))), /at most 50/)
})

test('frames name known phases and pseudocode lines, and each frame keeps its own snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([[1, 1, 0], [0, 1, 0], [1, 0, 1]]))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).maxArea, run.result)
  const early = run.frames[0].ids
  const late = run.frames.at(-1).ids
  assert.notStrictEqual(early, late)
  assert.ok(early.every(id => id === -1), 'the first frame has no visited cells')
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([[1, 1], [0, 1]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on fixed and generated grids', () => {
  const grids = [
    [[1]],
    [[0, 0, 0]],
    [[1, 1, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 0, 0, 1], [1, 1, 1, 0, 1, 1], [0, 1, 0, 0, 0, 0]],
    ...Array.from({ length: 20 }, (_, k) => makeGrid(200 + k, 2 + (k % 6), 2 + (k % 5))),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([max_area_of_island(g) for g in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(grids)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  grids.forEach((grid, index) => assert.equal(results[index], oracle(grid), `grid ${index}`))
})

test('every authored preset parses, builds, and matches the oracle', async () => {
  const { default: presets } = await import('../../config/examples/max-area-of-island.js')
  for (const preset of presets) {
    assert.equal(buildTrace(parseInput(preset.gridStr)).result, oracle(preset.grid), preset.label)
  }
})
