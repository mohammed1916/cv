import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const INF = 2147483647

// Independent oracle: Bellman-Ford style relaxation until nothing changes.
// Gates start at 0; every open cell takes one more than its cheapest open neighbour.
function oracle(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const dist = grid.map(row => row.map(value => (value === 0 ? 0 : value === -1 ? -1 : INF)))
  let changed = true
  while (changed) {
    changed = false
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        if (dist[r][c] === -1) continue
        for (const [nr, nc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
          if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || dist[nr][nc] === -1) continue
          if (dist[nr][nc] !== INF && dist[nr][nc] + 1 < dist[r][c]) {
            dist[r][c] = dist[nr][nc] + 1
            changed = true
          }
        }
      }
    }
  }
  return dist
}

const solve = grid => buildTrace(parseInput(JSON.stringify(grid))).result

const SAMPLE = [
  [INF, -1, 0, INF, INF],
  [INF, INF, INF, -1, INF],
  [INF, -1, INF, -1, INF],
  [0, INF, INF, INF, INF],
]

// Random grids: each cell is a wall, gate or empty room with fixed probabilities.
function randomGrid(seed, rows, cols) {
  let state = seed
  const rnd = n => { state = (state * 1103515245 + 12345) & 0x7fffffff; return (state >> 16) % n }
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => {
    const roll = rnd(10)
    return roll < 2 ? -1 : roll < 3 ? 0 : INF
  }))
}

test('sample grid matches the oracle', () => {
  assert.deepEqual(solve(SAMPLE), oracle(SAMPLE))
})

test('random grids match the oracle, including unreachable rooms', () => {
  for (let seed = 1; seed <= 120; seed += 1) {
    const grid = randomGrid(seed, 1 + (seed % 6), 1 + ((seed * 3) % 7))
    assert.deepEqual(solve(grid), oracle(grid), `seed=${seed}`)
  }
})

test('no gate leaves every empty room unreachable, and walls stay unchanged', () => {
  const grid = [[INF, -1], [INF, INF]]
  assert.deepEqual(solve(grid), [[INF, -1], [INF, INF]])
})

test('rejects malformed grids', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[[0,1]]'), /-1 \(wall\), 0 \(gate\)/)
  assert.throws(() => parseInput('[[0,0],[0]]'), /same non-zero length/)
})

test('frames name known phases and existing pseudocode lines, and never show a later distance', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(SAMPLE))))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).rooms, run.result)
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  // Each frame copies the grid, so an earlier frame keeps its own snapshot.
  assert.notEqual(run.frames[0].rooms, run.frames.at(-1).rooms)
  assert.equal(run.frames[0].rooms[0][0], INF)
})

test('Python solution agrees with the oracle', t => {
  try {
    execFileSync('python3', ['--version'], { stdio: 'ignore' })
  } catch {
    t.skip('python3 is not installed')
    return
  }
  const cases = [SAMPLE, [[0, 2147483647], [-1, 2147483647]], [[2147483647]], randomGrid(9, 4, 5), randomGrid(10, 5, 3)]
  const script = `${python}
import json, sys
cases = json.loads(sys.argv[1])
out = []
for grid in cases:
    walls_and_gates(grid)
    out.append(grid)
print(json.dumps(out))`
  const out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' }))
  cases.forEach((grid, index) => assert.deepEqual(out[index], oracle(grid), `case ${index}`))
})
