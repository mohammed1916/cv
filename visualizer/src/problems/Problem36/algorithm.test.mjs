import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: list the 27 units (9 rows, 9 columns, 9 boxes) as cell coordinates and count each digit.
function oracle(board) {
  const units = []
  for (let i = 0; i < 9; i++) {
    units.push(Array.from({ length: 9 }, (_, j) => [i, j]))
    units.push(Array.from({ length: 9 }, (_, j) => [j, i]))
  }
  for (let br = 0; br < 9; br += 3) {
    for (let bc = 0; bc < 9; bc += 3) {
      units.push(Array.from({ length: 9 }, (_, k) => [br + Math.floor(k / 3), bc + (k % 3)]))
    }
  }
  return units.every(unit => {
    const counts = new Map()
    for (const [r, c] of unit) {
      const cell = board[r][c]
      if (cell === '.') continue
      counts.set(cell, (counts.get(cell) ?? 0) + 1)
      if (counts.get(cell) > 1) return false
    }
    return true
  })
}

// A valid full grid from a shifted pattern, then blanks and optional mutations from a seeded generator.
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

test('the generated base grid is itself valid (guards the random cases below)', () => {
  assert.equal(oracle(baseGrid()), true)
})

test('random partial boards with blanks and single mutations match the independent oracle', () => {
  const random = seededRandom(20261125)
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9']
  let invalidCount = 0
  for (let trial = 0; trial < 300; trial++) {
    const board = baseGrid().map(row => row.map(cell => (random() < 0.5 ? '.' : cell)))
    if (random() < 0.5) {
      const r = Math.floor(random() * 9)
      const c = Math.floor(random() * 9)
      board[r][c] = random() < 0.2 ? '.' : digits[Math.floor(random() * 9)]
    }
    const expected = oracle(board)
    if (!expected) invalidCount++
    const run = buildTrace(parseInput(JSON.stringify(board)))
    assert.equal(run.result, expected, `trial ${trial}: ${JSON.stringify(board)}`)
  }
  assert.ok(invalidCount > 0, 'the random cases should include invalid boards')
})

test('a duplicate names the partner cell, and the last frame matches the result', () => {
  const board = baseGrid()
  board[0][1] = board[0][0] // same digit next to each other in row 1
  const run = assertWorkspaceRun(defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap }), buildTrace(parseInput(JSON.stringify(board))))
  const last = run.frames.at(-1)
  assert.equal(run.result, false)
  assert.equal(last.phase, 'duplicate')
  assert.deepEqual(last.conflict.with, [0, 0])
  assert.equal(last.conflict.unit, 'row')
})

test('parseInput rejects malformed boards', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(baseGrid().slice(1))), /nine rows/)
  assert.throws(() => parseInput(JSON.stringify(baseGrid().map((row, i) => (i === 2 ? row.slice(1) : row)))), /nine cells/)
  assert.throws(() => parseInput(JSON.stringify(baseGrid().map((row, i) => (i === 0 ? ['0', ...row.slice(1)] : row)))), /must be "1" to "9"/)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(baseGrid()))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on valid, invalid and empty boards', () => {
  const empty = Array.from({ length: 9 }, () => Array(9).fill('.'))
  const duplicateColumn = baseGrid().map(row => [...row])
  duplicateColumn[4][0] = duplicateColumn[3][0]
  const cases = [baseGrid(), empty, duplicateColumn]
  const script = `${python}\nimport json, sys\nboards = json.loads(sys.argv[1])\nprint(json.dumps([is_valid_sudoku(b) for b in boards]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((board, index) => assert.equal(results[index], oracle(board), `case ${index}`))
})
