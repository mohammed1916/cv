// Staircase search: start at the top-right corner. A larger value removes its column, a smaller value removes its row.

export const phases = [
  { id: 'start', label: 'Start at top-right', description: 'Begin at row 0 and the last column. Each comparison discards one row or one column.' },
  { id: 'compare', label: 'Compare cell', description: 'Read the value at the current row and column and compare it with the target.' },
  { id: 'found', label: 'Target found', description: 'The current cell equals the target, so the search returns true.' },
  { id: 'drop_col', label: 'Drop column', description: 'The value is larger than the target. Every value below it in this column is also larger, so move one column left.' },
  { id: 'drop_row', label: 'Drop row', description: 'The value is smaller than the target. Every value left of it in this row is also smaller, so move one row down.' },
  { id: 'done', label: 'Complete', description: 'The position has left the matrix without a match, so the answer is false.' },
]

// Input shape: {"matrix": [[...], ...], "target": t}. Official constraints: 1 <= rows, columns <= 300,
// values and target in -10^9..10^9, every row and every column sorted ascending.
// Visual limit (not a solver limit): the drawing shows at most 10 rows and 10 columns.
export const VISUAL_MAX_SIDE = 10

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"matrix": [[1, 4], [2, 5]], "target": 4}.')
  const { matrix, target } = input
  if (!Array.isArray(matrix) || matrix.length < 1 || matrix.length > 300 || !Array.isArray(matrix[0])) throw new Error('matrix must be a non-empty list of rows (at most 300).')
  const cols = matrix[0].length
  if (cols < 1 || cols > 300) throw new Error('Each row must have between 1 and 300 values.')
  if (!matrix.every(row => Array.isArray(row) && row.length === cols && row.every(v => Number.isInteger(v) && Math.abs(v) <= 1e9))) {
    throw new Error('Every row must have the same length, and each value must be an integer from -10^9 to 10^9.')
  }
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < cols; c++) {
      if (c > 0 && matrix[r][c] < matrix[r][c - 1]) throw new Error('Each row must be sorted in ascending order.')
      if (r > 0 && matrix[r][c] < matrix[r - 1][c]) throw new Error('Each column must be sorted in ascending order.')
    }
  }
  if (!Number.isInteger(target) || Math.abs(target) > 1e9) throw new Error('target must be an integer from -10^9 to 10^9.')
  if (matrix.length > VISUAL_MAX_SIDE || cols > VISUAL_MAX_SIDE) throw new Error(`Visual limit: the drawing shows at most ${VISUAL_MAX_SIDE} rows and ${VISUAL_MAX_SIDE} columns.`)
  return { matrix, target }
}

export function buildTrace({ matrix, target }) {
  const rows = matrix.length
  const cols = matrix[0].length
  const frames = []
  let row = 0
  let col = cols - 1
  const snap = (phase, activeLine, message, extra = {}) => frames.push({ phase, activeLine, message, row, col, target, ...extra })

  snap('start', 2, `Start at row 0, column ${col}. Target ${target}.`, {
    why: `We check one cell and move, and repeat until we find ${target} or the pointer leaves the matrix. The pointer starts at the top-right corner, where row 0 is the smallest and the last column is the largest.`,
  })

  while (row < rows && col >= 0) {
    const value = matrix[row][col]
    const cmp = { left: { label: `matrix[${row}][${col}]`, value }, right: { label: 'target', value: target } }
    if (value === target) {
      snap('found', 4, `matrix[${row}][${col}] = ${value} equals the target.`, {
        value, found: true,
        why: `The cell at row ${row}, column ${col} holds ${value}, which equals the target ${target}, so the search is over.`,
        compare: { ...cmp, op: '=', verdict: `${value} equals ${target}: found.` },
      })
      snap('done', 7, 'Return true.', {
        value, found: true,
        why: `The loop stops here because the target was found at row ${row}, column ${col}. Return true.`,
      })
      return { input: { matrix, target }, result: true, frames }
    }
    snap('compare', 4, `matrix[${row}][${col}] = ${value} compared with target ${target}.`, {
      value, found: null,
      why: `The pointer is at row ${row}, column ${col}. Compare ${value} with the target ${target} to decide which line can be removed.`,
      compare: { ...cmp, op: value > target ? '>' : '<', verdict: value > target ? `${value} is larger, so column ${col} cannot hold the target.` : `${value} is smaller, so row ${row} cannot hold the target.` },
    })
    if (value > target) {
      col -= 1
      snap('drop_col', 5, `${value} > ${target}: column ${col + 1} is eliminated, so move left to column ${col}.`, {
        value, found: null,
        why: `${value} is larger than ${target}. Every value below it in column ${col + 1} is also larger, so the whole column is removed. Move left to column ${col}.`,
      })
    } else {
      row += 1
      snap('drop_row', 6, `${value} < ${target}: row ${row - 1} is eliminated, so move down to row ${row}.`, {
        value, found: null,
        why: `${value} is smaller than ${target}. Every value left of it in row ${row - 1} is also smaller, so the whole row is removed. Move down to row ${row}.`,
      })
    }
  }

  snap('done', 7, `The position left the matrix without ${target}. Return false.`, {
    value: null, found: false,
    why: `The loop stops here because the pointer left the matrix (row ${row} of ${rows}, column ${col}). Every row or column that could hold ${target} has been removed, so return false.`,
  })
  return { input: { matrix, target }, result: false, frames }
}

export const code = [
  'FUNCTION searchMatrix(matrix, target)',
  '  row ← 0; col ← last column index',
  '  WHILE row < rows AND col ≥ 0',
  '    IF matrix[row][col] = target THEN RETURN true',
  '    ELSE IF matrix[row][col] > target THEN col ← col − 1',
  '    ELSE row ← row + 1',
  '  RETURN false',
]

export const python = `def search_matrix(matrix, target):
    if not matrix or not matrix[0]:
        return False
    row, col = 0, len(matrix[0]) - 1
    while row < len(matrix) and col >= 0:
        value = matrix[row][col]
        if value == target:
            return True
        if value > target:
            col -= 1
        else:
            row += 1
    return False`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 4, 3: 5, 4: 7, 5: 10, 6: 12, 7: 13 }
