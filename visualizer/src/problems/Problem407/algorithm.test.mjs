import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/trapping-rain-water-ii.js'

// Independent oracle: fixed-point iteration on water levels. Border cells keep their height;
// every interior level starts at infinity and is lowered to max(height, lowest neighbour level)
// until nothing changes. The answer is the sum of level minus height.
function oracle(grid) {
  const m = grid.length
  const n = grid[0].length
  const level = grid.map((row, r) => row.map((h, c) => (r === 0 || r === m - 1 || c === 0 || c === n - 1 ? h : Infinity)))
  let changed = true
  while (changed) {
    changed = false
    for (let r = 1; r < m - 1; r++) {
      for (let c = 1; c < n - 1; c++) {
        const lowest = Math.min(level[r - 1][c], level[r + 1][c], level[r][c - 1], level[r][c + 1])
        const next = Math.max(grid[r][c], lowest)
        if (next < level[r][c]) { level[r][c] = next; changed = true }
      }
    }
  }
  let total = 0
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) total += level[r][c] - grid[r][c]
  return total
}

function makeRng(seed) {
  let state = seed >>> 0
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32
}

test('presets match the fixed-point oracle', () => {
  for (const preset of presets) {
    assert.equal(buildTrace(parseInput(JSON.stringify(preset.heightMap))).result, oracle(preset.heightMap), preset.label)
  }
})

test('random small maps match the fixed-point oracle', () => {
  const rand = makeRng(407)
  for (let trial = 0; trial < 300; trial++) {
    const m = 1 + Math.floor(rand() * 6)
    const n = 1 + Math.floor(rand() * 6)
    const grid = Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(rand() * 10)))
    assert.equal(buildTrace(parseInput(JSON.stringify(grid))).result, oracle(grid), JSON.stringify(grid))
  }
})

test('rejects ragged, empty, oversized and out-of-range maps', () => {
  assert.throws(() => parseInput('[]'), /non-empty array/)
  assert.throws(() => parseInput('[[1,2],[3]]'), /same non-zero length/)
  assert.throws(() => parseInput('[[1,-1]]'), /0 to 20000/)
  assert.throws(() => parseInput('[[1,20001]]'), /0 to 20000/)
  assert.throws(() => parseInput(JSON.stringify([new Array(201).fill(1)])), /200 by 200/)
})

test('frames name known phases and pseudocode lines, and water only grows', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.heightMap))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).water, run.result)
    for (let i = 1; i < run.frames.length; i++) {
      assert.ok(run.frames[i].water >= run.frames[i - 1].water)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0].heightMap))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const grids = presets.map(preset => preset.heightMap).concat([[[3, 3, 3], [3, 0, 3], [3, 3, 3]], [[1]], [[1, 2, 3, 4]]])
  const script = `${python}\nimport json,sys\nprint(json.dumps([trap_rain_water(g) for g in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(grids)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  grids.forEach((grid, i) => assert.equal(results[i], oracle(grid), `grid ${i}`))
})
