import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, minimumHealth, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every right/down path, track the running health, and keep the best start.
// Starting health H survives a path if H + (every prefix sum of the path) >= 1, so the least H is
// max(1, 1 - minimum prefix sum). Exponential, so it is used only on small grids.
function oracle(grid) {
  const R = grid.length
  const C = grid[0].length
  let best = Infinity
  const walk = (r, c, minPrefix, sum) => {
    sum += grid[r][c]
    minPrefix = Math.min(minPrefix, sum)
    if (r === R - 1 && c === C - 1) {
      best = Math.min(best, Math.max(1, 1 - minPrefix))
      return
    }
    if (r + 1 < R) walk(r + 1, c, minPrefix, sum)
    if (c + 1 < C) walk(r, c + 1, minPrefix, sum)
  }
  walk(0, 0, Infinity, 0)
  return best
}

// Deterministic pseudo-random grids so the test is repeatable.
function lcg(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

function randomGrid(rand, rows, cols, span) {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => Math.floor(rand() * (2 * span + 1)) - span))
}

const presets = [
  [[-4, 7, -8, 2], [-6, -3, 9, -5], [4, -12, -2, 6], [-3, 5, -7, -4]],
  [[3, 5], [7, 2]],
  [[-2, -3], [-4, -5]],
  [[-17]],
  [[0]],
]

test('the reverse DP agrees with the path-enumeration oracle on presets and random small grids', () => {
  for (const grid of presets) assert.equal(minimumHealth(grid), oracle(grid), JSON.stringify(grid))
  const rand = lcg(20241)
  for (let trial = 0; trial < 300; trial++) {
    const rows = 1 + Math.floor(rand() * 4)
    const cols = 1 + Math.floor(rand() * 4)
    const grid = randomGrid(rand, rows, cols, 9)
    assert.equal(minimumHealth(grid), oracle(grid), JSON.stringify(grid))
  }
})

test('the trace result equals the oracle and the final frame reports it', () => {
  for (const grid of presets) {
    const run = buildTrace(grid)
    assert.equal(run.result, oracle(grid))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.dp[0][0], run.result)
  }
})

test('every frame is a complete snapshot: earlier frames never show later cells', () => {
  const run = buildTrace(presets[0])
  const R = presets[0].length
  const C = presets[0][0].length
  const finalTable = run.frames.at(-1).dp
  run.frames.forEach((frame, index) => {
    assert.equal(frame.dp.length, R + 1, `frame ${index}`)
    if (frame.cell && frame.phase === 'need') {
      const [r, c] = frame.cell
      assert.equal(frame.dp[r][c], Infinity, `cell not yet written at frame ${index}`)
    }
  })
  assert.ok(finalTable[0][0] !== Infinity)
  assert.ok(C > 0)
})

test('input parsing enforces the official grid shape and value range', () => {
  assert.throws(() => parseInput('[]'), /non-empty array/)
  assert.throws(() => parseInput('[[1,2],[3]]'), /same nonzero length/)
  assert.throws(() => parseInput('[[1001]]'), /-1000 to 1000/)
  assert.throws(() => parseInput('[[1.5]]'), /integer/)
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 201 }, () => [0]))), /200 by 200/)
})

test('the step-through trace refuses grids over the visual limit but the solver still runs', () => {
  const big = Array.from({ length: 21 }, () => Array(21).fill(1))
  assert.throws(() => buildTrace(big), /Visual trace limit/)
  assert.equal(minimumHealth(big), 1)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const grid of presets) assertWorkspaceRun(algorithm, buildTrace(grid))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(presets[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle (skipped when python3 is unavailable)', () => {
  const rand = lcg(7)
  const grids = [...presets, ...Array.from({ length: 40 }, () => randomGrid(rand, 1 + Math.floor(rand() * 4), 1 + Math.floor(rand() * 4), 9))]
  const script = `${python}
import json, sys
print(json.dumps([calculate_minimum_hp(g) for g in json.loads(sys.argv[1])]))`
  let output
  try {
    output = execFileSync('python3', ['-I', '-c', script, JSON.stringify(grids)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(output)
  grids.forEach((grid, index) => assert.equal(results[index], oracle(grid), JSON.stringify(grid)))
})
