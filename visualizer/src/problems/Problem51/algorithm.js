// Backtracking one row at a time. Sets record occupied columns and both diagonal directions,
// so a candidate square is checked in O(1). Every queen placed is removed before the next column is tried.
// Visual limit (not a solver limit): the scene and trace support n up to VISUAL_MAX_N.
export const VISUAL_MAX_N = 8

export const phases = [
  { id: 'init', label: 'Start', description: 'Empty board, and empty sets of used columns and diagonals.' },
  { id: 'start', label: 'Place row 0', description: 'Begin placing queens from the first row.' },
  { id: 'solution', label: 'Solution', description: 'Every row has a queen, so record a copy of the board.' },
  { id: 'candidate', label: 'Try column', description: 'Consider the next column in the current row.' },
  { id: 'check', label: 'Under attack?', description: 'A square is safe only if its column and both diagonals are unused.' },
  { id: 'place', label: 'Place queen', description: 'Put a queen on the square and mark its column and diagonals.' },
  { id: 'descend', label: 'Next row', description: 'Recurse to place a queen in the next row.' },
  { id: 'backtrack', label: 'Remove queen', description: 'Undo the placement so the next column can be tried.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded board.' },
]

// Official constraint: 1 <= n <= 9. The visual limit is VISUAL_MAX_N.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('Enter n as a whole number, for example 4.')
  const n = Number(trimmed)
  if (n < 1 || n > 9) throw new Error('n must be between 1 and 9.')
  if (n > VISUAL_MAX_N) throw new Error(`Visual limit: n up to ${VISUAL_MAX_N} so the trace stays readable.`)
  return n
}

export function buildTrace(n) {
  const frames = []
  const board = Array.from({ length: n }, () => Array(n).fill('.'))
  const cols = new Set()
  const diag1 = new Set()
  const diag2 = new Set()
  const solutions = []

  const snapshotBoard = () => board.map(row => row.join(''))
  // Each reason is built from that frame's own values, so the explanation matches the board shown.
  const WHY = {
    init: () => `An empty board has no queens, so no column or diagonal is in use yet.`,
    start: () => `Row 0 is filled first, and each of its ${n} columns is tried in turn.`,
    solution: ({ row }) => `Row ${row} is past the last row, so all ${n} queens fit with no conflicts. That is one valid arrangement.`,
    candidate: ({ row, col }) => `Row ${row}, column ${col} is one possible spot for the queen in this row.`,
    check: ({ row, col, attacked, attackers }) => attacked
      ? `(${row}, ${col}) shares a column or diagonal with ${attackers.length} queen(s), so it cannot hold a queen.`
      : `(${row}, ${col}) shares no column or diagonal with any queen, so it is a legal spot.`,
    place: ({ row, col }) => `Marking column ${col} and diagonals ${row - col} and ${row + col} lets later checks run in O(1) time.`,
    descend: ({ row }) => `Row ${row + 1} is filled next, using the queens already placed in rows 0 to ${row}.`,
    backtrack: ({ row, col }) => col + 1 < n
      ? `Removing (${row}, ${col}) frees column ${col} and its diagonals, so column ${col + 1} in row ${row} can be tested next.`
      : `Removing (${row}, ${col}) frees column ${col} and its diagonals. Row ${row} has no columns left, so the search returns to the row above.`,
    done: () => `Every arrangement recorded during the search is the answer.`,
  }
  const push = fields => frames.push({
    why: WHY[fields.phase](fields),
    compare: null,
    ...fields,
    board: snapshotBoard(),
    cols: [...cols].sort((a, b) => a - b),
    diag1: [...diag1].sort((a, b) => a - b),
    diag2: [...diag2].sort((a, b) => a - b),
    solutionCount: solutions.length,
  })

  // Board cells that are queens in rows above `row` and attack square (row, col), for display only.
  const attackersOf = (row, col) => {
    const attackers = []
    for (let r = 0; r < row; r++) {
      for (let c = 0; c < n; c++) {
        if (board[r][c] !== 'Q') continue
        if (c === col) attackers.push({ row: r, col: c, kind: 'column' })
        else if (r - c === row - col || r + c === row + col) attackers.push({ row: r, col: c, kind: 'diagonal' })
      }
    }
    return attackers
  }

  push({ phase: 'init', activeLine: 2, row: null, col: null, attacked: null, attackers: [], message: `Start for n = ${n}: an empty ${n}×${n} board.` })

  function place(row) {
    if (row === n) {
      solutions.push(snapshotBoard())
      push({ phase: 'solution', activeLine: 4, row, col: null, attacked: null, attackers: [], message: `Row ${row} is past the last row. Solution ${solutions.length} recorded.` })
      return
    }
    for (let col = 0; col < n; col++) {
      push({ phase: 'candidate', activeLine: 5, row, col, attacked: null, attackers: [], message: `Row ${row}: try column ${col}.` })
      const attacked = cols.has(col) || diag1.has(row - col) || diag2.has(row + col)
      const attackers = attackersOf(row, col)
      if (attacked) {
        push({ phase: 'check', activeLine: 6, row, col, attacked: true, attackers, compare: { left: { label: 'Attacking queens', value: attackers.length }, right: { label: 'Allowed', value: 0 }, op: '>', verdict: 'Under attack, so skip this column.' }, message: `(${row}, ${col}) is under attack, so skip this column.` })
        continue
      }
      push({ phase: 'check', activeLine: 6, row, col, attacked: false, attackers, compare: { left: { label: 'Attacking queens', value: attackers.length }, right: { label: 'Allowed', value: 0 }, op: '=', verdict: 'Safe, so place a queen here.' }, message: `(${row}, ${col}) is safe.` })

      board[row][col] = 'Q'
      cols.add(col)
      diag1.add(row - col)
      diag2.add(row + col)
      push({ phase: 'place', activeLine: 7, row, col, attacked: false, attackers, message: `Place a queen at (${row}, ${col}) and mark its column and diagonals.` })

      push({ phase: 'descend', activeLine: 8, row, col, attacked: false, attackers, message: `Recurse to row ${row + 1}.` })
      place(row + 1)

      board[row][col] = '.'
      cols.delete(col)
      diag1.delete(row - col)
      diag2.delete(row + col)
      push({ phase: 'backtrack', activeLine: 9, row, col, attacked: false, attackers: [], message: `Remove the queen at (${row}, ${col}) and unmark it.` })
    }
  }

  push({ phase: 'start', activeLine: 10, row: 0, col: null, attacked: null, attackers: [], message: 'Call place(0) to fill row 0.' })
  place(0)
  push({ phase: 'done', activeLine: 11, row: null, col: null, attacked: null, attackers: [], message: `Done. ${solutions.length} solution(s) for n = ${n}.` })
  return { input: n, result: solutions, frames }
}

export const code = [
  'FUNCTION solveNQueens(n)',
  '  cols, diag1, diag2 ← empty sets; board ← n×n empty; solutions ← empty list',
  '  FUNCTION place(row)',
  '    IF row = n THEN record a copy of board in solutions, RETURN',
  '    FOR col FROM 0 TO n - 1',
  '      IF col, row - col, or row + col is in use THEN skip this col',
  '      put a queen at (row, col) and mark col and both diagonals',
  '      place(row + 1)',
  '      remove the queen and unmark col and both diagonals',
  '  place(0)',
  '  RETURN solutions',
]

export const python = `def solve_n_queens(n):
    cols, diag1, diag2 = set(), set(), set()
    board = [['.'] * n for _ in range(n)]
    solutions = []
    def place(row):
        if row == n:
            solutions.append([''.join(r) for r in board])
            return
        for col in range(n):
            if col in cols or (row - col) in diag1 or (row + col) in diag2:
                continue
            board[row][col] = 'Q'
            cols.add(col); diag1.add(row - col); diag2.add(row + col)
            place(row + 1)
            board[row][col] = '.'
            cols.remove(col); diag1.remove(row - col); diag2.remove(row + col)
    place(0)
    return solutions`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 9, 6: 10, 7: 12, 8: 14, 9: 15, 10: 17, 11: 18 }
