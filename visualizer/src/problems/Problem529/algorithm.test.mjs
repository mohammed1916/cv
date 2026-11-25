import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const DIRECTIONS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]

// Independent oracle: compute the revealed set by repeated sweeps to a fixed point,
// instead of a queue. A revealed cell with no adjacent mine pulls in its unrevealed neighbours.
function oracle(board, [r0, c0]) {
  const rows = board.length
  const cols = board[0].length
  const inside = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols
  const mineCount = (r, c) => DIRECTIONS.filter(([dr, dc]) => inside(r + dr, c + dc) && board[r + dr][c + dc] === 'M').length
  const out = board.map(row => [...row])
  if (board[r0][c0] === 'M') {
    out[r0][c0] = 'X'
    return out
  }
  const revealed = new Set([`${r0},${c0}`])
  let grew = true
  while (grew) {
    grew = false
    for (const key of [...revealed]) {
      const [r, c] = key.split(',').map(Number)
      if (mineCount(r, c) !== 0) continue
      for (const [dr, dc] of DIRECTIONS) {
        const nr = r + dr
        const nc = c + dc
        const nkey = `${nr},${nc}`
        if (inside(nr, nc) && !revealed.has(nkey) && board[nr][nc] === 'E') {
          revealed.add(nkey)
          grew = true
        }
      }
    }
  }
  for (const key of revealed) {
    const [r, c] = key.split(',').map(Number)
    const count = mineCount(r, c)
    out[r][c] = count > 0 ? String(count) : 'B'
  }
  return out
}

// Deterministic pseudo-random boards so the test is reproducible.
function boards() {
  let seed = 12345
  const next = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed / 0x7fffffff
  }
  const cases = []
  for (let size = 1; size <= 5; size++) {
    for (let trial = 0; trial < 12; trial++) {
      const rows = 1 + Math.floor(next() * size) + (size > 1 ? 1 : 0)
      const cols = 1 + Math.floor(next() * size) + (size > 1 ? 1 : 0)
      const board = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (next() < 0.25 ? 'M' : 'E')))
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (board[r][c] === 'E') cases.push({ board, click: [r, c] })
        }
      }
    }
  }
  return cases
}

test('every click on generated boards matches the fixed-point oracle', () => {
  for (const { board, click } of boards()) {
    const run = buildTrace(parseInput(JSON.stringify({ board, click })))
    assert.deepEqual(run.result, oracle(board, click), `board=${JSON.stringify(board)} click=${click}`)
  }
})

test('a click on a mine only marks that mine as X', () => {
  const board = [['E', 'M'], ['E', 'E']]
  assert.deepEqual(buildTrace(parseInput(JSON.stringify({ board, click: [0, 1] }))).result, [['E', 'X'], ['E', 'E']])
})

test('rejects malformed boards, bad cells, and out-of-range clicks', () => {
  assert.throws(() => parseInput('{"board":[],"click":[0,0]}'), /non-empty/)
  assert.throws(() => parseInput('{"board":[["E"],["E","E"]],"click":[0,0]}'), /equal in length/)
  assert.throws(() => parseInput('{"board":[["E","1"]],"click":[0,0]}'), /"M" \(mine\) or "E"/)
  assert.throws(() => parseInput('{"board":[["E"]],"click":[0,1]}'), /outside the board/)
  assert.throws(() => parseInput('{"board":[["E"]],"click":[0]}'), /\[row, col\]/)
})

test('frames name known phases and existing pseudocode lines, and finish with the revealed board', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { board, click } of boards().slice(0, 40)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ board, click }))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).board, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"board":[["E","M","E"],["E","E","E"]],"click":[1,2]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on generated boards', () => {
  const cases = boards().slice(0, 150).map(({ board, click }) => ({ board, click }))
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])\nprint(json.dumps([update_board([list(r) for r in c['board']], c['click']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(({ board, click }) => oracle(board, click)))
})
