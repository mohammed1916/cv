import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracle: try every cell of the grid as the meeting point and keep the cheapest.
function oracle(grid) {
  const homes = []
  grid.forEach((row, r) => row.forEach((cell, c) => { if (cell === 1) homes.push([r, c]) }))
  let best = Infinity
  grid.forEach((row, pr) => row.forEach((_, pc) => {
    const total = homes.reduce((sum, [r, c]) => sum + Math.abs(r - pr) + Math.abs(c - pc), 0)
    best = Math.min(best, total)
  }))
  return best
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomGrid(random) {
  const rows = 1 + Math.floor(random() * 6)
  const cols = 1 + Math.floor(random() * 6)
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => (random() < 0.35 ? 1 : 0)))
}

const PRESETS = [
  [[1, 0, 0, 0, 1], [0, 0, 1, 0, 0], [1, 0, 0, 1, 0], [0, 1, 0, 0, 1]],
  [[0, 0, 0], [0, 1, 0]],
  [[1, 0, 1, 0, 0, 1]],
]

test('random grids match the try-every-cell oracle', () => {
  const random = seeded(296)
  for (let trial = 0; trial < 300; trial++) {
    const grid = randomGrid(random)
    const run = buildTrace(parseInput(JSON.stringify(grid)))
    assert.equal(run.result, oracle(grid), `grid=${JSON.stringify(grid)}`)
  }
})

test('authored presets match the oracle and pass workspace validation', () => {
  for (const grid of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(grid))))
    assert.equal(run.result, oracle(grid))
  }
})

test('the wrapped [grid] preset form is accepted', () => {
  assert.deepEqual(parseInput(JSON.stringify([[[0, 1], [1, 0]]])), [[0, 1], [1, 0]])
})

test('a grid with no homes returns 0', () => {
  assert.equal(buildTrace(parseInput('[[0,0],[0,0]]')).result, 0)
})

test('every highlighted pseudocode line has a Python mapping', () => {
  const used = new Set(buildTrace(parseInput('[[1,0,1],[0,0,1]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects invalid grids', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[[1,0],[1]]'), /same length/)
  assert.throws(() => parseInput('[[2,0]]'), /0 \(empty\) or 1/)
  assert.throws(() => parseInput('[[1,0],3]'), /must be an array/)
})

test('Python solution agrees with the oracle on presets and random grids', () => {
  const random = seeded(11)
  const grids = [...PRESETS, ...Array.from({ length: 40 }, () => randomGrid(random))]
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_total_distance(g) for g in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(grids)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  grids.forEach((grid, index) => assert.equal(results[index], oracle(grid), `grid=${JSON.stringify(grid)}`))
})
