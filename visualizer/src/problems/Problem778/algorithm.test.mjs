import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--778.js'

// Independent oracle: bottleneck shortest path. best[cell] is the least possible maximum height
// over all routes from (0, 0) to the cell, counting both endpoints. Relax until nothing changes.
function oracle(grid) {
  const n = grid.length
  const best = grid.map(row => row.map(() => Infinity))
  best[0][0] = grid[0][0]
  let changed = true
  while (changed) {
    changed = false
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
          const nr = r + dr
          const nc = c + dc
          if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue
          const through = Math.max(best[r][c], grid[nr][nc])
          if (through < best[nr][nc]) {
            best[nr][nc] = through
            changed = true
          }
        }
      }
    }
  }
  return best[n - 1][n - 1]
}

function lcg(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

// A random grid whose heights are a permutation of 0 .. n*n-1, as the official constraints require.
function randomGrid(seed) {
  const rand = lcg(seed)
  const n = 1 + Math.floor(rand() * 5)
  const heights = Array.from({ length: n * n }, (_, i) => i)
  for (let i = heights.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[heights[i], heights[j]] = [heights[j], heights[i]]
  }
  return Array.from({ length: n }, (_, r) => heights.slice(r * n, r * n + n))
}

test('random permutation grids and the authored presets match the bottleneck oracle', () => {
  for (let seed = 1; seed <= 80; seed++) {
    const grid = parseInput(JSON.stringify(randomGrid(seed)))
    assert.equal(buildTrace(grid).result, oracle(grid), `seed=${seed}`)
  }
  for (const preset of presets) {
    const grid = parseInput(JSON.stringify(preset.input))
    assert.equal(buildTrace(grid).result, oracle(grid), preset.label)
  }
})

test('the start cell counts: a high start raises the answer even when the rest is low', () => {
  assert.equal(buildTrace([[3, 0], [2, 1]]).result, 3)
  assert.equal(buildTrace([[0]]).result, 0)
})

test('rejects non-square grids, non-permutation heights, and grids past the visual limit', () => {
  assert.throws(() => parseInput('[[0,1],[2]]'), /square/)
  assert.throws(() => parseInput('[[0,0],[1,2]]'), /distinct values 0 to 3/)
  assert.throws(() => parseInput('[[0,1],[2,4]]'), /distinct values 0 to 3/)
  const big = Array.from({ length: 13 }, (_, r) => Array.from({ length: 13 }, (_, c) => r * 13 + c))
  assert.throws(() => parseInput(JSON.stringify(big)), /12 by 12/)
})

test('frames use known phases and pseudocode lines, and each frame owns its snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(presets[0].input))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).lo, run.result)
  const visitedArrays = new Set(run.frames.map(frame => frame.visited))
  assert.equal(visitedArrays.size, run.frames.length, 'visited arrays are shared between frames')
})

test('every pseudocode line highlighted by a frame has a Python line', () => {
  const used = new Set(buildTrace(presets[0].input).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random grids', () => {
  const cases = [...presets.map(p => p.input), ...Array.from({ length: 40 }, (_, i) => randomGrid(i + 1))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([swim_in_water(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((grid, index) => assert.equal(results[index], oracle(grid), `case ${index}`))
})
