import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a completed board must hold 1-9 exactly once in every row, column and box,
// and must keep every clue. It checks the answer rather than repeating the solver's search.
function oracle(clues, solved) {
  if (solved.length !== 9 || solved.some(row => row.length !== 9)) return false
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (clues[r][c] !== '.' && clues[r][c] !== solved[r][c]) return false
    }
  }
  const units = []
  for (let i = 0; i < 9; i++) {
    units.push(Array.from({ length: 9 }, (_, j) => solved[i][j]))
    units.push(Array.from({ length: 9 }, (_, j) => solved[j][i]))
  }
  for (let br = 0; br < 9; br += 3) {
    for (let bc = 0; bc < 9; bc += 3) {
      units.push(Array.from({ length: 9 }, (_, k) => solved[br + Math.floor(k / 3)][bc + (k % 3)]))
    }
  }
  return units.every(unit => [...unit].sort().join('') === '123456789')
}

// A valid full grid from a shifted pattern; blanks are added by a seeded generator.
function baseGrid() {
  return Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (_, c) =>
    String(((3 * (r % 3) + Math.floor(r / 3) + c) % 9) + 1)))
}

function seededRandom(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

const presets = [
  // Clue-only boards chosen for this test: a single gap, an empty board, and a sparse board.
  baseGrid().map((row, r) => row.map((cell, c) => (r === 0 && c === 0 ? '.' : cell))),
  Array.from({ length: 9 }, () => Array(9).fill('.')),
  baseGrid().map((row, r) => row.map((cell, c) => ((r + c) % 3 === 0 ? cell : '.'))),
]

test('solved boards keep every clue and satisfy the row, column and box rules', () => {
  for (const clues of presets) {
    const run = buildTrace(clues)
    assert.equal(oracle(clues, run.result.map(row => [...row])), true, JSON.stringify(clues))
  }
})

test('random partially filled grids are solved correctly', () => {
  const random = seededRandom(20261126)
  for (let trial = 0; trial < 40; trial++) {
    const clues = baseGrid().map(row => row.map(cell => (random() < 0.45 ? '.' : cell)))
    const run = buildTrace(clues)
    assert.equal(oracle(clues, run.result.map(row => [...row])), true, `trial ${trial}`)
  }
})

test('parseInput rejects malformed boards and clues that already clash', () => {
  assert.throws(() => parseInput('[1,2]'), /nine rows/)
  assert.throws(() => parseInput(JSON.stringify(baseGrid().map((row, i) => (i === 3 ? row.slice(0, 8) : row)))), /nine cells/)
  assert.throws(() => parseInput(JSON.stringify(baseGrid().map((row, i) => (i === 0 ? ['0', ...row.slice(1)] : row)))), /must be "1" to "9"/)
  const clash = baseGrid().map(row => [...row])
  clash[0][1] = clash[0][0] // duplicates a clue within row 1
  assert.throws(() => parseInput(JSON.stringify(clash)), /repeat/)
})

test('frames name known phases and existing pseudocode lines; each frame keeps its own board text', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(presets[0]))
  const last = run.frames.at(-1)
  assert.equal(last.phase, 'done')
  assert.equal(last.board, run.result.join(''))
  // The first frame still shows the original clue at the gap, not a later digit.
  assert.equal(run.frames[0].board[0], '.')
  for (const frame of run.frames) assert.equal(frame.board.length, 81)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(presets[2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on the test boards', () => {
  const script = `${python}\nimport json, sys\nboards = json.loads(sys.argv[1])\nprint(json.dumps([solve_sudoku([list(row) for row in b]) for b in boards]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(presets)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  presets.forEach((clues, index) => assert.equal(oracle(clues, results[index]), true, `case ${index}`))
})
