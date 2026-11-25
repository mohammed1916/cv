import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count every land side that faces water or the outside of the grid.
function oracle(grid) {
  let sides = 0
  const land = (r, c) => r >= 0 && c >= 0 && r < grid.length && c < grid[0].length && grid[r][c] === 1
  grid.forEach((row, r) => row.forEach((cell, c) => {
    if (cell !== 1) return
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      if (!land(r + dr, c + dc)) sides++
    }
  }))
  return sides
}

// Exactly one island, checked by a separate flood fill (the solver's own count is not reused).
function singleIsland(grid) {
  const cells = []
  grid.forEach((row, r) => row.forEach((cell, c) => { if (cell === 1) cells.push([r, c]) }))
  if (cells.length === 0) return false
  const key = (r, c) => `${r},${c}`
  const reached = new Set([key(...cells[0])])
  const queue = [cells[0]]
  while (queue.length) {
    const [r, c] = queue.shift()
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const nr = r + dr
      const nc = c + dc
      if (grid[nr]?.[nc] === 1 && !reached.has(key(nr, nc))) {
        reached.add(key(nr, nc))
        queue.push([nr, nc])
      }
    }
  }
  return reached.size === cells.length
}

const presets = [
  [[0, 1, 1, 0, 0], [1, 1, 0, 0, 0], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]],
  [[1, 1, 1, 1], [1, 1, 1, 1]],
  [[1]],
  [[1, 1, 1, 1, 1, 1]],
  [[1, 0], [1, 1], [0, 1]],
]

let seed = 463
const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed }
const sampled = []
while (sampled.length < 120) {
  const rows = 1 + (next() % 6)
  const cols = 1 + (next() % 6)
  const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (next() % 3 === 0 ? 0 : 1)))
  if (singleIsland(grid)) sampled.push(grid)
}

test('trace result matches the cell-side oracle on presets and sampled single-island grids', () => {
  for (const grid of [...presets, ...sampled]) {
    const run = buildTrace(parseInput(JSON.stringify(grid)))
    assert.equal(run.result, oracle(grid), `grid=${JSON.stringify(grid)}`)
  }
})

test('rejects malformed grids, ragged rows and grids without exactly one island', () => {
  assert.throws(() => parseInput('[[0,2]]'), /0 or 1/)
  assert.throws(() => parseInput('[[1,1],[1]]'), /same length/)
  assert.throws(() => parseInput('[[0,0]]'), /exactly one island/)
  assert.throws(() => parseInput('[[1,0,1]]'), /exactly one island/)
})

test('the visual limit is labelled and the oracle still covers the larger grid', () => {
  const big = Array.from({ length: 9 }, () => Array.from({ length: 8 }, () => 1))
  assert.throws(() => buildTrace(big), /Visual limit/)
  assert.equal(oracle(big), 2 * (9 + 8))
})

test('frames name known phases and existing pseudocode lines, and end on the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const grid of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(grid))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.perimeter, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(presets[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...presets, ...sampled.slice(0, 60)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([island_perimeter(g) for g in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((grid, index) => assert.equal(results[index], oracle(grid), `grid=${JSON.stringify(grid)}`))
})
