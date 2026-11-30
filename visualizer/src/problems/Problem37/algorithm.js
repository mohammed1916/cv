// Backtracking over the 81 cells in reading order. Each empty cell tries digits 1 to 9; a digit is kept
// only if it fits the row, column and box, and it is undone when the rest of the board cannot be filled.

// Visual limit (not a solver limit): the trace stores one board snapshot per step, so long searches stop early.
export const MAX_FRAMES = 60000

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin filling the first cell in reading order.' },
  { id: 'skip', label: 'Clue', description: 'A given digit is fixed, so move on to the next cell.' },
  { id: 'try', label: 'Try digit', description: 'Test whether a digit fits the row, column and box of the current cell.' },
  { id: 'place', label: 'Place digit', description: 'The digit fits, so write it into the cell as a guess.' },
  { id: 'recurse', label: 'Go deeper', description: 'Fill the remaining cells with this guess in place.' },
  { id: 'backtrack', label: 'Undo guess', description: 'No digit completes the rest after this guess, so clear the cell and try the next digit.' },
  { id: 'done', label: 'Solved', description: 'Every cell holds a digit that fits its row, column and box.' },
]

// Input is a JSON array of nine rows of nine strings: "1" to "9" for clues, "." for empty cells.
export function parseInput(text) {
  let board
  try {
    board = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of nine rows, each with nine strings such as "5" or ".".')
  }
  if (!Array.isArray(board) || board.length !== 9) throw new Error('The board must have exactly nine rows.')
  board.forEach((row, r) => {
    if (!Array.isArray(row) || row.length !== 9) throw new Error(`Row ${r + 1} must have exactly nine cells.`)
    row.forEach((cell, c) => {
      if (typeof cell !== 'string' || !/^[1-9.]$/.test(cell)) throw new Error(`Cell ${r + 1},${c + 1} must be "1" to "9" or ".".`)
    })
  })
  const copy = board.map(row => [...row])
  // The clues must not already break a rule, or no completion can exist.
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const digit = copy[r][c]
      if (digit === '.') continue
      copy[r][c] = '.'
      const clash = findClash(copy, r, c, digit)
      copy[r][c] = digit
      if (clash) throw new Error(`The clues repeat ${digit} in the same ${clash.unit} as row ${r + 1}, column ${c + 1}.`)
    }
  }
  return copy
}

// Returns null when digit fits cell (r, c); otherwise the first unit and the cell that already holds it.
function findClash(board, r, c, digit) {
  for (let j = 0; j < 9; j++) if (j !== c && board[r][j] === digit) return { unit: 'row', with: [r, j] }
  for (let i = 0; i < 9; i++) if (i !== r && board[i][c] === digit) return { unit: 'column', with: [i, c] }
  const top = 3 * Math.floor(r / 3)
  const left = 3 * Math.floor(c / 3)
  for (let i = top; i < top + 3; i++) {
    for (let j = left; j < left + 3; j++) {
      if ((i !== r || j !== c) && board[i][j] === digit) return { unit: 'box', with: [i, j] }
    }
  }
  return null
}

export function buildTrace(clues) {
  const board = clues.map(row => [...row]) // the working copy the search mutates
  const frames = []
  const snapshot = () => board.map(row => row.join('')).join('')
  const push = fields => {
    if (frames.length >= MAX_FRAMES) throw new Error(`Visual limit: this trace would exceed ${MAX_FRAMES} steps. Try a board with more clues.`)
    frames.push({ pos: null, r: null, c: null, digit: null, reason: null, conflict: null, compare: null, why: null, board: snapshot(), ...fields })
  }

  function backtrack(pos) {
    if (pos === 81) {
      push({ phase: 'done', activeLine: 3, pos, why: 'Position 81 is past the last cell, so every cell holds a digit that passed its row, column and box checks.', message: 'All 81 cells are filled.' })
      return true
    }
    const r = Math.floor(pos / 9)
    const c = pos % 9
    if (board[r][c] !== '.') {
      push({ phase: 'skip', activeLine: 5, pos, r, c, digit: board[r][c], why: `Row ${r + 1}, column ${c + 1} already holds the clue ${board[r][c]}, which the search must keep, so it moves on.`, compare: { left: { label: 'Cell', value: board[r][c] }, right: { label: 'Empty', value: '.' }, op: '≠', verdict: 'A clue is not empty, so skip it.' }, message: `Row ${r + 1}, column ${c + 1} is a clue ${board[r][c]}: skip.` })
      return backtrack(pos + 1)
    }
    for (let d = 1; d <= 9; d++) {
      const digit = String(d)
      const clash = findClash(board, r, c, digit)
      if (clash) {
        push({ phase: 'try', activeLine: 7, pos, r, c, digit, reason: clash.unit, conflict: { with: clash.with }, why: `${digit} already sits in the same ${clash.unit} at row ${clash.with[0] + 1}, column ${clash.with[1] + 1}, so ${digit} cannot go at row ${r + 1}, column ${c + 1}.`, compare: { left: { label: 'Digit', value: digit }, right: { label: 'Same cell in ' + clash.unit, value: board[clash.with[0]][clash.with[1]] }, op: '=', verdict: 'Equal, so this digit is rejected.' },
          message: `${digit} is rejected: it already appears in the same ${clash.unit}.` })
        continue
      }
      push({ phase: 'try', activeLine: 7, pos, r, c, digit, reason: null, conflict: null, why: `No cell in row ${r + 1}, column ${c + 1}, or its box holds ${digit}, so ${digit} is a candidate here.`, compare: { left: { label: 'Digit', value: digit }, right: { label: 'Matching cells', value: 0 }, op: '=', verdict: 'No match, so the digit fits.' }, message: `${digit} fits row ${r + 1}, column ${c + 1} and its box.` })
      board[r][c] = digit
      push({ phase: 'place', activeLine: 8, pos, r, c, digit, why: `${digit} fits, so it is written at row ${r + 1}, column ${c + 1} as a guess that the rest of the board can test.`, message: `Place ${digit} at row ${r + 1}, column ${c + 1} as a guess.` })
      push({ phase: 'recurse', activeLine: 9, pos, r, c, digit, why: `With ${digit} in row ${r + 1}, column ${c + 1}, the search moves to row ${Math.floor((pos + 1) / 9) + 1}, column ${((pos + 1) % 9) + 1} to see whether the board can still be completed.`, message: `Fill the remaining cells after ${digit}.` })
      if (backtrack(pos + 1)) return true
      board[r][c] = '.'
      push({ phase: 'backtrack', activeLine: 10, pos, r, c, digit, why: `Every digit after ${digit} at row ${r + 1}, column ${c + 1} failed to complete the board, so this guess is cleared before trying the next digit.`, message: `No completion after ${digit}: clear row ${r + 1}, column ${c + 1}.` })
    }
    return false
  }

  push({ phase: 'init', activeLine: 12, pos: 0, why: 'The search begins at row 1, column 1 and visits cells in reading order.', message: 'Call backtrack from the first cell.' })
  if (!backtrack(0)) throw new Error('No digits can complete this board.')
  const result = board.map(row => row.join(''))
  return { input: clues, result, frames }
}

export const code = [
  'FUNCTION solveSudoku(board)',
  '  FUNCTION backtrack(pos)',
  '    IF pos = 81 THEN RETURN true',
  '    r ← floor(pos / 9), c ← pos mod 9',
  "    IF board[r][c] ≠ '.' THEN RETURN backtrack(pos + 1)",
  "    FOR d ← '1' TO '9' DO",
  '      IF d fits row r, column c and box THEN',
  '        board[r][c] ← d',
  '        IF backtrack(pos + 1) THEN RETURN true',
  "        board[r][c] ← '.'",
  '    RETURN false',
  '  backtrack(0)',
  '  RETURN board',
]

export const python = `def solve_sudoku(board):
    def can_place(r, c, d):
        for i in range(9):
            if board[r][i] == d or board[i][c] == d:
                return False
        top, left = 3 * (r // 3), 3 * (c // 3)
        for i in range(top, top + 3):
            for j in range(left, left + 3):
                if board[i][j] == d:
                    return False
        return True

    def backtrack(pos):
        if pos == 81:
            return True
        r, c = divmod(pos, 9)
        if board[r][c] != '.':
            return backtrack(pos + 1)
        for d in '123456789':
            if can_place(r, c, d):
                board[r][c] = d
                if backtrack(pos + 1):
                    return True
                board[r][c] = '.'
        return False

    backtrack(0)
    return board`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 13, 3: 14, 4: 16, 5: 17, 6: 19, 7: 20, 8: 21, 9: 22, 10: 24, 11: 25, 12: 27, 13: 28 }
