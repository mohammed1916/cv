// Count ships by their top-left cell: a ship cell with no ship above or to its left starts a new ship.
// Official constraints: 1 <= m, n <= 200, each cell is '.' or 'X' (verified against local-reference raw statement).

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with zero ships and scan the board row by row.' },
  { id: 'scan', label: 'Check cell', description: 'Look at the next cell. Water is skipped at once.' },
  { id: 'skip_part', label: 'Continues a ship', description: 'An X directly above or to the left means this cell extends a ship that is already counted.' },
  { id: 'found_ship', label: 'New ship', description: 'No X above or to the left, so this cell is the first cell of a new ship. Count it.' },
  { id: 'done', label: 'Complete', description: 'Return the number of ships.' },
]

export function parseInput(text) {
  let board
  try {
    board = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter the board as a JSON array of rows, for example [["X",".."],[".","."]].')
  }
  if (!Array.isArray(board) || board.length < 1 || board.length > 200) throw new Error('The board needs between 1 and 200 rows.')
  const width = Array.isArray(board[0]) ? board[0].length : 0
  if (width < 1 || width > 200) throw new Error('Each row needs between 1 and 200 cells.')
  for (const row of board) {
    if (!Array.isArray(row) || row.length !== width) throw new Error('Every row must be an array with the same length.')
    for (const cell of row) {
      if (cell !== 'X' && cell !== '.') throw new Error('Each cell must be "X" (ship) or "." (water).')
    }
  }
  return board
}

export function buildTrace(board) {
  const frames = []
  const starts = []
  let count = 0
  const rows = board.length
  const cols = board[0].length
  const push = fields => frames.push({ ...fields, count, starts: starts.map(start => [...start]) })

  push({ phase: 'init', activeLine: 2, row: null, col: null, verdict: null,
    message: `Start with 0 ships on a ${rows} by ${cols} board.` })

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (board[i][j] !== 'X') {
        push({ phase: 'scan', activeLine: 4, row: i, col: j, verdict: 'water',
          message: `Cell (${i}, ${j}) is water. Skip it.` })
        continue
      }
      push({ phase: 'scan', activeLine: 4, row: i, col: j, verdict: 'ship',
        message: `Cell (${i}, ${j}) is a ship cell. Check the cell above and the cell to the left.` })
      if (i > 0 && board[i - 1][j] === 'X') {
        push({ phase: 'skip_part', activeLine: 5, row: i, col: j, verdict: 'up',
          message: `Cell (${i - 1}, ${j}) above is a ship cell, so this cell continues that ship. Skip it.` })
        continue
      }
      if (j > 0 && board[i][j - 1] === 'X') {
        push({ phase: 'skip_part', activeLine: 6, row: i, col: j, verdict: 'left',
          message: `Cell (${i}, ${j - 1}) to the left is a ship cell, so this cell continues that ship. Skip it.` })
        continue
      }
      count++
      starts.push([i, j])
      push({ phase: 'found_ship', activeLine: 7, row: i, col: j, verdict: 'start',
        message: `No ship cell above or to the left. Cell (${i}, ${j}) starts ship #${count}.` })
    }
  }

  push({ phase: 'done', activeLine: 8, row: null, col: null, verdict: null, message: `Done. ${count} ship${count === 1 ? '' : 's'}.` })
  return { input: board, result: count, frames }
}

export const code = [
  'FUNCTION countBattleships(board)',
  '  count ← 0',
  '  FOR each row i and column j',
  '    IF board[i][j] is water THEN CONTINUE',
  '    IF i > 0 AND board[i-1][j] is ship THEN CONTINUE',
  '    IF j > 0 AND board[i][j-1] is ship THEN CONTINUE',
  '    count ← count + 1',
  '  RETURN count',
]

export const python = `def count_battleships(board):
    count = 0
    for i, row in enumerate(board):
        for j, cell in enumerate(row):
            if cell != 'X':
                continue
            if i > 0 and board[i - 1][j] == 'X':
                continue
            if j > 0 and board[i][j - 1] == 'X':
                continue
            count += 1
    return count`

// Pseudocode line -> Python line, so Python highlights follow the same comparison.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11, 8: 12 }
