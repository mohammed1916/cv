// Two passes with row and column marks: pass 1 records every row and column holding an original zero,
// pass 2 clears each cell whose row or column is marked. Marks come from the original grid only.
export const phases = [
  { id: 'init', label: 'Marks', description: 'Start with empty sets of rows and columns to clear.' },
  { id: 'scan', label: 'Scan', description: 'Look at every cell of the original grid for a zero.' },
  { id: 'mark', label: 'Mark', description: 'A zero marks its row and its column. Only original zeros mark, so new zeros never spread.' },
  { id: 'zero', label: 'Clear', description: 'Set a cell to zero when its row or its column is marked.' },
  { id: 'done', label: 'Complete', description: 'Every marked row and column is cleared, and the grid is changed in place.' },
]

// Input: a JSON array of equal-length, non-empty rows of integers.
// Assumed official rules (verify): 1 to 200 rows and columns, values from -2^31 to 2^31 - 1.
export function parseInput(text) {
  let matrix
  try {
    matrix = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the grid as JSON, for example [[1,0],[2,3]].')
  }
  if (!Array.isArray(matrix) || matrix.length === 0) throw new Error('The matrix must be a non-empty 2D array.')
  const width = Array.isArray(matrix[0]) ? matrix[0].length : 0
  if (width === 0) throw new Error('Every row must be a non-empty array.')
  if (matrix.length > 200 || width > 200) throw new Error('Assumed official size: at most 200 rows and 200 columns.')
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== width) throw new Error('Every row must have the same length.')
    for (const value of row) {
      if (!Number.isInteger(value) || value < -2147483648 || value > 2147483647) throw new Error('Entries must be integers in the 32-bit signed range.')
    }
  }
  return matrix
}

// The visual replays every cell twice, so it caps the grid for display. The solver itself has no such cap.
const VISUAL_CELL_LIMIT = 400

export function buildTrace(original) {
  const rowsCount = original.length
  const colsCount = original[0].length
  if (rowsCount * colsCount > VISUAL_CELL_LIMIT) {
    throw new Error(`Visual limit: this replay shows at most ${VISUAL_CELL_LIMIT} cells. Use a smaller grid.`)
  }
  const grid = original.map(row => [...row])
  const frames = []
  const zeroRows = new Set()
  const zeroCols = new Set()
  // One plain reason per phase; compare is set only on frames that test a cell against zero.
  const WHY = {
    init: 'Nothing is marked yet, so the first pass starts from empty row and column sets.',
    scan: 'Only the original grid decides marks, so each cell is tested against zero as read.',
    mark: 'A zero in the original grid marks its whole row and column for clearing.',
    zero: 'A cell is cleared exactly when its row or its column was marked in the first pass.',
    done: 'Every marked row and column has been cleared, so the grid is final.',
  }
  const snap = fields => frames.push({
    why: WHY[fields.phase] ?? '',
    compare: null,
    ...fields,
    matrix: grid.map(row => [...row]),
    rows: [...zeroRows].sort((a, b) => a - b),
    cols: [...zeroCols].sort((a, b) => a - b),
  })

  snap({ phase: 'init', r: -1, c: -1, activeLine: 2, message: 'Start with no marked rows and no marked columns.' })

  for (let r = 0; r < rowsCount; r++) {
    for (let c = 0; c < colsCount; c++) {
      snap({ phase: 'scan', r, c, activeLine: 3, why: `Cell (${r}, ${c}) holds ${original[r][c]}; only a value of exactly 0 can mark its row and column.`, compare: { left: { label: `original[${r}][${c}]`, value: original[r][c] }, right: { label: '0', value: 0 }, op: '===', verdict: original[r][c] === 0 ? 'Zero, so this cell marks its row and column.' : 'Not zero, so nothing is marked.' }, message: `Check original cell (${r}, ${c}) = ${original[r][c]}.` })
      if (original[r][c] === 0) {
        zeroRows.add(r)
        zeroCols.add(c)
        snap({ phase: 'mark', r, c, activeLine: 4, why: `The zero at (${r}, ${c}) forces row ${r} and column ${c} to be cleared, so both are recorded.`, compare: { left: { label: `original[${r}][${c}]`, value: original[r][c] }, right: { label: '0', value: 0 }, op: '===', verdict: 'Equal, so row and column are marked.' }, message: `Zero at (${r}, ${c}): mark row ${r} and column ${c}.` })
      }
    }
  }

  for (let r = 0; r < rowsCount; r++) {
    for (let c = 0; c < colsCount; c++) {
      const marked = zeroRows.has(r) || zeroCols.has(c)
      if (marked) grid[r][c] = 0
      snap({ phase: 'zero', r, c, activeLine: 6,
        why: marked
          ? `Row ${r} or column ${c} is in the marked sets, so cell (${r}, ${c}) must become 0.`
          : `Neither row ${r} nor column ${c} is marked, so cell (${r}, ${c}) keeps its value ${grid[r][c]}.`,
        message: marked
          ? `Cell (${r}, ${c}) is in a marked ${zeroRows.has(r) ? 'row' : 'column'}: set it to 0.`
          : `Cell (${r}, ${c}) is in no marked row or column: keep ${grid[r][c]}.` })
    }
  }

  snap({ phase: 'done', r: -1, c: -1, activeLine: 7, message: 'Every marked row and column is cleared.' })
  return { input: original, result: grid, frames }
}

export const code = [
  'FUNCTION setZeroes(matrix)',
  '  zeroRows ← empty set, zeroCols ← empty set',
  '  FOR EACH cell (r, c) IN matrix',
  '    IF matrix[r][c] = 0 THEN add r to zeroRows and c to zeroCols',
  '  FOR EACH cell (r, c) IN matrix',
  '    IF r IN zeroRows OR c IN zeroCols THEN matrix[r][c] ← 0',
  '  RETURN matrix',
]

export const python = `def set_zeroes(matrix):
    rows = set()
    cols = set()
    for r in range(len(matrix)):
        for c in range(len(matrix[0])):
            if matrix[r][c] == 0:
                rows.add(r)
                cols.add(c)
    for r in range(len(matrix)):
        for c in range(len(matrix[0])):
            if r in rows or c in cols:
                matrix[r][c] = 0
    return matrix`

export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 9, 6: 11, 7: 13 }
