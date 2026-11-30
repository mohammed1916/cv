// One pass over the board. Each filled cell must be new in its row, its column and its 3x3 box.
// The three sets for every unit record which cell holds each digit, so a clash can point at its partner.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create empty digit sets for the nine rows, nine columns and nine boxes.' },
  { id: 'check', label: 'Check cell', description: 'Test a filled cell against the digits already seen in its row, column and box.' },
  { id: 'continue', label: 'Empty cell', description: 'Empty cells are ignored.' },
  { id: 'duplicate', label: 'Duplicate found', description: 'The digit already appears in a shared row, column or box, so the board is invalid.' },
  { id: 'mark', label: 'Record digit', description: 'The digit is new in all three units, so record it in each.' },
  { id: 'done', label: 'Complete', description: 'Every filled cell passed, so the partial board is valid.' },
]

// Input is a JSON array of nine rows, each with nine strings: "1" to "9" or "." for empty.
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
  return board.map(row => [...row])
}

export function buildTrace(board) {
  const frames = []
  // Each unit maps a digit to the cell that holds it: rows[r] maps digit -> column, cols[c] maps digit -> row,
  // boxes[b] maps digit -> flat position 9 * row + column.
  const rows = Array.from({ length: 9 }, () => new Map())
  const cols = Array.from({ length: 9 }, () => new Map())
  const boxes = Array.from({ length: 9 }, () => new Map())
  // Frames copy the sets as sorted digit lists, so no frame shares a live structure with the run.
  const snapshot = () => ({
    rowDigits: rows.map(unit => [...unit.keys()].sort()),
    colDigits: cols.map(unit => [...unit.keys()].sort()),
    boxDigits: boxes.map(unit => [...unit.keys()].sort()),
  })
  const push = fields => frames.push({ compare: null, why: null, pos: null, r: null, c: null, box: null, value: null, conflict: null, filled: 0, ...snapshot(), ...fields })
  let filled = 0

  push({ phase: 'init', activeLine: 2, why: 'Each unit needs an empty set so that a repeated digit can be detected the first time it appears.', message: 'Create empty digit sets for rows, columns and boxes.' })
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const pos = 9 * r + c
      const value = board[r][c]
      const box = 3 * Math.floor(r / 3) + Math.floor(c / 3)
      if (value === '.') {
        push({ phase: 'continue', activeLine: 6, pos, r, c, box, value, filled, why: `Cell ${r + 1},${c + 1} is "." so it places no digit and cannot clash with anything.`, message: `Row ${r + 1}, column ${c + 1} is empty: skip.` })
        continue
      }
      push({ phase: 'check', activeLine: 8, pos, r, c, box, value, filled,
        why: `The ${value} must be checked against ${rows[r].size} digits in row ${r + 1}, ${cols[c].size} in column ${c + 1} and ${boxes[box].size} in box ${box + 1}.`,
        message: `Is ${value} new in row ${r + 1}, column ${c + 1} and box ${box + 1}?` })
      let conflict = null
      if (rows[r].has(value)) {
        const other = rows[r].get(value)
        conflict = { unit: 'row', digit: value, with: [r, other] }
      } else if (cols[c].has(value)) {
        const other = cols[c].get(value)
        conflict = { unit: 'column', digit: value, with: [other, c] }
      } else if (boxes[box].has(value)) {
        const other = boxes[box].get(value)
        conflict = { unit: 'box', digit: value, with: [Math.floor(other / 9), other % 9] }
      }
      if (conflict) {
        const [wr, wc] = conflict.with
        push({ phase: 'duplicate', activeLine: 8, pos, r, c, box, value, filled, conflict,
          why: `${value} is already in the ${conflict.unit} at row ${wr + 1}, column ${wc + 1}, so the board is invalid and the scan stops.`,
          compare: { left: { label: 'New digit', value }, right: { label: 'Digit already in unit', value }, op: '=', verdict: `Same digit in the same ${conflict.unit}.` },
          message: `${value} already appears in the same ${conflict.unit} at row ${wr + 1}, column ${wc + 1}.` })
        return { input: board, result: false, frames }
      }
      rows[r].set(value, c)
      cols[c].set(value, r)
      boxes[box].set(value, pos)
      filled++
      push({ phase: 'mark', activeLine: 9, pos, r, c, box, value, filled, why: `${value} passed the row, column and box checks, so it is recorded for the cells after row ${r + 1}, column ${c + 1}.`, compare: { left: { label: 'Filled cells', value: filled }, right: { label: 'Cells on board', value: 81 }, op: '<=', verdict: 'Still within the 81 cells.' }, message: `Record ${value} in row ${r + 1}, column ${c + 1}, and its unit sets.` })
    }
  }
  push({ phase: 'done', activeLine: 10, pos: 81, filled, why: `All ${filled} filled cells passed their row, column and box checks, so the partial board is valid.`, message: `All ${filled} filled cells are unique. The board is valid.` })
  return { input: board, result: true, frames }
}

export const code = [
  'FUNCTION isValidSudoku(board)',
  '  rows, cols, boxes ← nine empty sets each',
  '  FOR r ← 0 TO 8 DO',
  '    FOR c ← 0 TO 8 DO',
  '      v ← board[r][c]',
  "      IF v = '.' THEN CONTINUE",
  '      b ← 3 * floor(r / 3) + floor(c / 3)',
  '      IF v IN rows[r] OR v IN cols[c] OR v IN boxes[b] THEN RETURN false',
  '      ADD v TO rows[r], cols[c] and boxes[b]',
  '  RETURN true',
]

export const python = `def is_valid_sudoku(board):
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    for r in range(9):
        for c in range(9):
            v = board[r][c]
            if v == '.':
                continue
            b = 3 * (r // 3) + c // 3
            if v in rows[r] or v in cols[c] or v in boxes[b]:
                return False
            rows[r].add(v)
            cols[c].add(v)
            boxes[b].add(v)
    return True`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 8, 7: 10, 8: 11, 9: 13, 10: 16 }
