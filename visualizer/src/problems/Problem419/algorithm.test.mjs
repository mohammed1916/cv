import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: flood-fill the 4-connected components of 'X' cells.
// Valid boards have only straight, non-touching ships, so each component is one ship.
function oracle(board) {
  const rows = board.length
  const cols = board[0].length
  const seen = board.map(row => row.map(() => false))
  let ships = 0
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (board[i][j] !== 'X' || seen[i][j]) continue
      ships++
      const stack = [[i, j]]
      seen[i][j] = true
      while (stack.length) {
        const [r, c] = stack.pop()
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = r + dr
          const nc = c + dc
          if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue
          if (board[nr][nc] === 'X' && !seen[nr][nc]) {
            seen[nr][nc] = true
            stack.push([nr, nc])
          }
        }
      }
    }
  }
  return ships
}

// A valid board: every 4-connected component is a straight horizontal or vertical segment.
function isValidBoard(board) {
  const rows = board.length
  const cols = board[0].length
  const seen = board.map(row => row.map(() => false))
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (board[i][j] !== 'X' || seen[i][j]) continue
      const cells = []
      const stack = [[i, j]]
      seen[i][j] = true
      while (stack.length) {
        const [r, c] = stack.pop()
        cells.push([r, c])
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = r + dr
          const nc = c + dc
          if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue
          if (board[nr][nc] === 'X' && !seen[nr][nc]) {
            seen[nr][nc] = true
            stack.push([nr, nc])
          }
        }
      }
      const sameRow = cells.every(([r]) => r === cells[0][0])
      const sameCol = cells.every(([, c]) => c === cells[0][1])
      if (!sameRow && !sameCol) return false
    }
  }
  return true
}

// Every board of the given size, as arrays of 'X' and '.' strings.
function allBoards(rows, cols) {
  const boards = []
  const total = 2 ** (rows * cols)
  for (let mask = 0; mask < total; mask++) {
    const board = []
    for (let i = 0; i < rows; i++) {
      const row = []
      for (let j = 0; j < cols; j++) row.push(mask & (1 << (i * cols + j)) ? 'X' : '.')
      board.push(row)
    }
    boards.push(board)
  }
  return boards
}

test('every valid 3x3, 3x4 and 4x4 board matches the flood-fill oracle', () => {
  for (const [rows, cols] of [[3, 3], [3, 4], [4, 4]]) {
    for (const board of allBoards(rows, cols).filter(isValidBoard)) {
      const run = buildTrace(parseInput(JSON.stringify(board)))
      assert.equal(run.result, oracle(board), JSON.stringify(board))
    }
  }
})

test('the first-cell rule counts one ship per component on valid boards only', () => {
  // A vertical ship of three cells is counted once: the two cells below its top are skipped.
  const board = [['X', '.'], ['X', '.'], ['X', '.']]
  assert.equal(oracle(board), 1)
  assert.equal(buildTrace(board).result, 1)
  const frames = buildTrace(board).frames.filter(frame => frame.verdict === 'up')
  assert.equal(frames.length, 2)
})

test('rejects malformed boards', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('[]'), /between 1 and 200/)
  assert.throws(() => parseInput('[["X"],["X","."]]'), /same length/)
  assert.throws(() => parseInput('[["Z"]]'), /"X".*"\."/)
})

test('frames name known phases and existing pseudocode lines, and count is monotone', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const boards = [
    [['X']],
    [['.', '.'], ['.', '.']],
    [['X', 'X', 'X', 'X', 'X']],
    [['X', '.', 'X'], ['.', '.', 'X'], ['X', '.', '.']],
  ]
  for (const board of boards) {
    const run = assertWorkspaceRun(algorithm, buildTrace(board))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).count, run.result)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.count >= previous)
      previous = frame.count
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([['X', '.'], ['X', 'X']]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on valid boards', () => {
  const boards = [...allBoards(3, 3).filter(isValidBoard).slice(0, 80), ...allBoards(3, 4).filter(isValidBoard).slice(0, 80)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([count_battleships(b) for b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(boards)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  boards.forEach((board, index) => assert.equal(results[index], oracle(board), JSON.stringify(board)))
})
