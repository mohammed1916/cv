// Rotate an n x n matrix 90 degrees clockwise in place, in two passes:
// transpose across the main diagonal, then reverse every row.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the size n. The first pass transposes the matrix across its main diagonal.' },
  { id: 'swap-pre', label: 'Pair before swap', description: 'Cells (i, j) and (j, i) are mirror images; their values must trade places.' },
  { id: 'swap-post', label: 'Pair after swap', description: 'The mirror pair has exchanged values; the cell pair above the diagonal is done.' },
  { id: 'reverse-pre', label: 'Row before reverse', description: 'The second pass reverses one row at a time, starting with row 0.' },
  { id: 'reverse-post', label: 'Row after reverse', description: 'The row now holds its rotated order.' },
  { id: 'done', label: 'Complete', description: 'Every row is reversed, so the matrix is rotated in place.' },
]

// Visual limit (not a solver limit): the grid is drawn for matrices up to 8 x 8.
export const VISUAL_LIMIT = 8

// Official constraints: n == rows == columns, 1 <= n <= 20, and -1000 <= value <= 1000.
export function parseInput(text) {
  let value = text
  if (typeof value === 'string') {
    try { value = JSON.parse(value) } catch { throw new Error('Use a JSON array of rows, such as [[1,2],[3,4]].') }
  }
  if (!Array.isArray(value) || value.length < 1 || value.length > 20) throw new Error('Use a square matrix with 1 to 20 rows.')
  const n = value.length
  if (value.some(row => !Array.isArray(row) || row.length !== n)) throw new Error('Every row must have exactly n values, so the matrix is square.')
  if (value.some(row => row.some(v => !Number.isInteger(v) || v < -1000 || v > 1000))) throw new Error('Values are integers from -1000 to 1000.')
  return value
}

export function buildTrace(parsed) {
  const n = parsed.length
  if (n > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the grid is drawn for matrices up to ${VISUAL_LIMIT} x ${VISUAL_LIMIT}. The solver itself has no such limit.`)
  }
  const matrix = parsed.map(row => [...row])
  const frames = []
  // Each frame copies the grid so that stepping back shows the grid as it was then.
  // Each frame's reason names the values it acts on. No frame compares two values, so compare stays null.
  const WHY = {
    start: `A clockwise turn is a transpose followed by reversing each row, so the transpose must come first. With n = ${n}, there are ${n * (n - 1) / 2} mirror pairs above the diagonal.`,
    'swap-pre': (i, j) => `Cell (${i}, ${j}) and its mirror (${j}, ${i}) hold ${matrix[i][j]} and ${matrix[j][i]}. The clockwise destination of each value is one of these two cells, so they must trade.`,
    'swap-post': (i, j) => `The pair now holds ${matrix[i][j]} and ${matrix[j][i]} after trading, so cell (${i}, ${j}) and its mirror are final for the transpose.`,
    'reverse-pre': r => `Row ${r} is still in transposed order, so reversing it turns that order into the clockwise order.`,
    'reverse-post': r => `Row ${r} now reads [${matrix[r].join(', ')}], which is its final rotated order.`,
    done: n => `All ${n} rows are reversed, so the matrix holds the clockwise rotation and no further steps are needed.`,
  }
  const reasonFor = fields => {
    const entry = WHY[fields.phase]
    if (typeof entry !== 'function') return entry
    if (fields.phase === 'swap-pre' || fields.phase === 'swap-post') return entry(fields.hi, fields.hj)
    if (fields.phase === 'done') return entry(n)
    return entry(fields.row)
  }
  const push = fields => frames.push({ ...fields, why: reasonFor(fields), compare: null, matrix: matrix.map(row => [...row]) })

  push({ phase: 'start', stage: 'transpose', hi: null, hj: null, row: null, activeLine: 2,
    message: `Size n = ${n}. First pass: transpose, swapping each cell above the diagonal with its mirror.` })
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      push({ phase: 'swap-pre', stage: 'transpose', hi: i, hj: j, row: null, activeLine: 5,
        message: `Swap matrix[${i}][${j}] = ${matrix[i][j]} with matrix[${j}][${i}] = ${matrix[j][i]}.` })
      const held = matrix[i][j]
      matrix[i][j] = matrix[j][i]
      matrix[j][i] = held
      push({ phase: 'swap-post', stage: 'transpose', hi: i, hj: j, row: null, activeLine: 5,
        message: `Now matrix[${i}][${j}] = ${matrix[i][j]} and matrix[${j}][${i}] = ${matrix[j][i]}.` })
    }
  }
  for (let r = 0; r < n; r++) {
    push({ phase: 'reverse-pre', stage: 'reverse', hi: null, hj: null, row: r, activeLine: 6,
      message: `Second pass: reverse row ${r}, currently [${matrix[r].join(', ')}].` })
    matrix[r].reverse()
    push({ phase: 'reverse-post', stage: 'reverse', hi: null, hj: null, row: r, activeLine: 7,
      message: `Row ${r} is now [${matrix[r].join(', ')}].` })
  }
  push({ phase: 'done', stage: 'reverse', hi: null, hj: null, row: null, activeLine: 8,
    message: 'Done: the matrix is rotated 90 degrees clockwise in place.' })
  return { input: parsed, result: matrix, frames }
}

export const code = [
  'FUNCTION rotate(matrix)',
  '  n ← length(matrix)',
  '  FOR i FROM 0 TO n − 1',
  '    FOR j FROM i + 1 TO n − 1',
  '      SWAP matrix[i][j] WITH matrix[j][i]',
  '  FOR EACH row IN matrix',
  '    REVERSE row',
  '  RETURN matrix',
]

export const python = `def rotate(matrix):
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
    return matrix`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
