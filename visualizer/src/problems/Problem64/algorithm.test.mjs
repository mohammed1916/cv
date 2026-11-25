import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every right/down route and keep the cheapest total cost.
function enumerateOracle(grid) {
  const m = grid.length
  const n = grid[0].length
  const walk = (r, c) => {
    const cost = grid[r][c]
    if (r === m - 1 && c === n - 1) return cost
    let best = Infinity
    if (r + 1 < m) best = Math.min(best, walk(r + 1, c))
    if (c + 1 < n) best = Math.min(best, walk(r, c + 1))
    return cost + best
  }
  return walk(0, 0)
}

// Deterministic pseudo-random grids so that failures are reproducible.
function grids(count, seed = 3) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
  const out = []
  for (let i = 0; i < count; i++) {
    const m = 1 + Math.floor(next() * 5)
    const n = 1 + Math.floor(next() * 5)
    out.push(Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(next() * 10))))
  }
  return out
}

test('the table result matches route enumeration on fixed and pseudo-random grids', () => {
  const fixed = [
    [[17]], [[0]], [[3, 7, 2, 9, 4]], [[4], [8], [1], [6]], [[0, 7, 4], [0, 0, 5], [8, 0, 0]],
    [[4, 1, 8, 2, 3], [7, 2, 1, 9, 4], [3, 8, 2, 1, 7], [6, 1, 4, 2, 3]],
  ]
  for (const grid of [...fixed, ...grids(300)]) {
    assert.equal(buildTrace({ grid }).result, enumerateOracle(grid), JSON.stringify(grid))
  }
})

test('the input grid is not changed by the trace', () => {
  const grid = [[1, 2], [3, 4]]
  buildTrace({ grid })
  assert.deepEqual(grid, [[1, 2], [3, 4]])
})

test('rejects malformed grids and the visual limit', () => {
  assert.throws(() => parseInput('{"grid": []}'), /non-empty/)
  assert.throws(() => parseInput('{"grid": [[1,2],[3]]}'), /same length/)
  assert.throws(() => parseInput('{"grid": [[1,-2]]}'), /integer from 0 to 200/)
  assert.throws(() => parseInput('{"grid": [[1.5]]}'), /integer from 0 to 200/)
  assert.throws(() => parseInput('{"grid": [' + Array(VISUAL_LIMIT + 1).fill('[1]').join(',') + ']}'), /Visual limit/)
  assert.throws(() => parseInput('nope'), /JSON object/)
  assert.deepEqual(parseInput('{"grid": [[1,2]]}'), { grid: [[1, 2]] })
})

test('traces are valid workspace runs and every frame is a snapshot of the table', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const grid of [[[1, 3, 1], [1, 5, 1], [4, 2, 1]], [[9]], [[2, 2, 2, 2]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ grid }))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).value, run.result)
    // The first frame still shows the untouched costs, not later sums.
    assert.deepEqual(run.frames[0].dp, grid)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ grid: [[1, 2], [3, 4]] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative grids', () => {
  const cases = [
    [[17]], [[3, 7, 2, 9, 4]], [[4], [8], [1], [6]], [[0, 7, 4], [0, 0, 5], [8, 0, 0]],
    [[4, 1, 8, 2, 3], [7, 2, 1, 9, 4], [3, 8, 2, 1, 7], [6, 1, 4, 2, 3]],
    ...grids(40, 9),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_path_sum(g) for g in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const answers = JSON.parse(out)
  cases.forEach((grid, index) => assert.equal(answers[index], enumerateOracle(grid), JSON.stringify(grid)))
})
