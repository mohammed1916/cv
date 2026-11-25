import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each empty cell, walk the four directions until a wall and count enemies.
function oracle(grid) {
  const m = grid.length
  const n = m ? grid[0].length : 0
  let best = 0
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] !== '0') continue
      let total = 0
      for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        let y = r + dr
        let x = c + dc
        while (y >= 0 && y < m && x >= 0 && x < n && grid[y][x] !== 'W') {
          if (grid[y][x] === 'E') total++
          y += dr
          x += dc
        }
      }
      best = Math.max(best, total)
    }
  }
  return best
}

function randomGrid(seed) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648
  const m = 1 + Math.floor(next() * 6)
  const n = 1 + Math.floor(next() * 6)
  return Array.from({ length: m }, () => Array.from({ length: n }, () => ['0', '0', 'E', 'W'][Math.floor(next() * 4)]))
}

test('segment sweep matches the four-direction oracle on random grids', () => {
  for (let seed = 1; seed <= 400; seed++) {
    const grid = randomGrid(seed)
    assert.equal(buildTrace(grid).result, oracle(grid), `seed ${seed} ${JSON.stringify(grid)}`)
  }
})

test('the authored presets match the oracle', () => {
  const presets = [
    [['0', 'E', '0', '0', 'W', '0'], ['E', '0', 'E', '0', 'E', '0'], ['0', '0', 'W', '0', 'E', '0'], ['E', '0', '0', '0', '0', 'E']],
    [['0', '0'], ['0', '0']],
    [['E', 'W'], ['W', 'E']],
    [['E', '0', 'E', 'W', 'E', '0']],
  ]
  for (const grid of presets) assert.equal(buildTrace(grid).result, oracle(grid))
})

test('parseInput rejects ragged rows and unknown cells', () => {
  assert.throws(() => parseInput('nope'), /JSON/)
  assert.throws(() => parseInput('[["0","E"],["0"]]'), /same length/)
  assert.throws(() => parseInput('[["0","X"]]'), /"0", "E" or "W"/)
  assert.throws(() => parseInput('[]'), /non-empty/)
})

test('frames name known phases and existing pseudocode lines and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const grid = [['0', 'E', '0', '0', 'W', '0'], ['E', '0', 'E', '0', 'E', '0']]
  const run = assertWorkspaceRun(algorithm, buildTrace(grid))
  assert.equal(run.frames.at(-1).best, run.result)
})

test('every highlighted pseudocode line maps to a Python line', () => {
  const used = new Set(buildTrace([['0', 'E'], ['E', '0']]).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const grids = Array.from({ length: 80 }, (_, i) => randomGrid(i + 1))
  const script = `${python}\nimport json,sys\nprint(json.dumps([max_killed_enemies(g) for g in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(grids)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  assert.deepEqual(JSON.parse(out), grids.map(oracle))
})
