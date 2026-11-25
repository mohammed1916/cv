import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every right/down route from the start to the end and keep those that touch no blocked cell.
function enumerateOracle(grid) {
  const m = grid.length
  const n = grid[0].length
  if (grid[0][0] === 1 || grid[m - 1][n - 1] === 1) return 0
  const walk = (r, c) => {
    if (grid[r][c] === 1) return 0
    if (r === m - 1 && c === n - 1) return 1
    let total = 0
    if (r + 1 < m) total += walk(r + 1, c)
    if (c + 1 < n) total += walk(r, c + 1)
    return total
  }
  return walk(0, 0)
}

// Deterministic pseudo-random grids so that failures are reproducible.
function grids(count, seed = 7) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
  const out = []
  for (let i = 0; i < count; i++) {
    const m = 1 + Math.floor(next() * 6)
    const n = 1 + Math.floor(next() * 6)
    out.push(Array.from({ length: m }, () => Array.from({ length: n }, () => (next() < 0.3 ? 1 : 0))))
  }
  return out
}

test('the table result matches route enumeration on fixed and pseudo-random grids', () => {
  const fixed = [
    [[0]], [[1]], [[0, 0, 0], [0, 0, 0]], [[1, 0, 0], [0, 0, 0]], [[0, 0, 0], [0, 0, 1]],
    [[0, 0, 1, 0, 0]], [[0, 1], [1, 0]], [[0, 0], [0, 0]],
    [[0, 0, 0, 0, 0, 0], [0, 1, 0, 1, 0, 0], [0, 0, 0, 0, 1, 0], [0, 1, 0, 0, 0, 0]],
  ]
  for (const grid of [...fixed, ...grids(300)]) {
    assert.equal(buildTrace({ obstacleGrid: grid }).result, enumerateOracle(grid), JSON.stringify(grid))
  }
})

test('blocked start or end gives zero with a short trace', () => {
  const run = buildTrace({ obstacleGrid: [[1, 0, 0], [0, 0, 0]] })
  assert.equal(run.result, 0)
  assert.deepEqual(run.frames.map(frame => frame.phase), ['blocked-end', 'done'])
})

test('rejects malformed grids and the visual limit', () => {
  assert.throws(() => parseInput('{"obstacleGrid": []}'), /non-empty/)
  assert.throws(() => parseInput('{"obstacleGrid": [[0,0],[0]]}'), /same length/)
  assert.throws(() => parseInput('{"obstacleGrid": [[0,2]]}'), /0 \(open\) or 1/)
  assert.throws(() => parseInput('{"obstacleGrid": [' + Array(VISUAL_LIMIT + 1).fill('[0]').join(',') + ']}'), /Visual limit/)
  assert.throws(() => parseInput('nope'), /JSON object/)
  assert.deepEqual(parseInput('{"obstacleGrid": [[0,1],[0,0]]}'), { obstacleGrid: [[0, 1], [0, 0]] })
})

test('traces are valid workspace runs with snapshot frames', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const grid of [[[0, 0, 0, 0, 0, 0], [0, 1, 0, 1, 0, 0], [0, 0, 0, 0, 1, 0]], [[0, 1, 0], [0, 0, 0]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ obstacleGrid: grid }))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).value, run.result)
    // Frames are snapshots: the first frame still shows an unfilled table.
    assert.ok(run.frames[0].dp.flat().filter(value => value !== 0).length <= 1)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ obstacleGrid: [[0, 1, 0], [0, 0, 0]] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative grids', () => {
  const cases = [
    [[0]], [[1]], [[1, 0, 0], [0, 0, 0]], [[0, 0, 0], [0, 0, 1]],
    [[0, 0, 0, 0, 0, 0], [0, 1, 0, 1, 0, 0], [0, 0, 0, 0, 1, 0], [0, 1, 0, 0, 0, 0]],
    ...grids(40, 11),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([unique_paths_with_obstacles(g) for g in json.loads(sys.argv[1])]))`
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
