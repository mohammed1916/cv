export function parseInput(text) {
  const matrix = JSON.parse(text)
  if (!Array.isArray(matrix) || matrix.length < 1 || matrix.length > 8 || matrix.some(row => !Array.isArray(row) || row.length !== matrix[0].length || row.length < 1 || row.length > 8 || row.some(v => !Number.isInteger(v) || v < 0 || v > 99))) {
    throw new Error('Enter a rectangular matrix of up to 8 by 8 integers from 0 to 99.')
  }
  return matrix
}

const JS_LINES = [
  'function isToeplitzMatrix(matrix) {',
  '  for (let r = 1; r < matrix.length; r++) {',
  '    for (let c = 1; c < matrix[0].length; c++) {',
  '      if (matrix[r][c] !== matrix[r - 1][c - 1]) return false // this diagonal changes value',
  '    }',
  '  }',
  '  return true // every diagonal is constant',
  '}',
]
const PY_LINES = [
  'def is_toeplitz_matrix(matrix):',
  '    for r in range(1, len(matrix)):',
  '        for c in range(1, len(matrix[0])):',
  '            if matrix[r][c] != matrix[r - 1][c - 1]:',
  '                return False',
  '    return True',
]
const L = s => JS_LINES.findIndex(t => t.includes(s)) + 1
const P = s => PY_LINES.findIndex(t => t.includes(s)) + 1

export const code = JS_LINES.map((text, index) => ({ line: index + 1, text }))
export const python = PY_LINES.join('\n')

// Each cell except the first row and column must equal its upper-left neighbour. Any mismatch fails the whole matrix.
export function buildTrace(matrix) {
  const rows = matrix.length, cols = matrix[0].length
  const frames = [{ phase: 'start', cell: null, pair: null, activeLine: L('for (let r = 1'), pythonLine: P('for r in range(1'),
    why: 'A diagonal is constant when each cell equals its upper-left neighbour. Checking every such pair covers every diagonal.',
    message: 'Every cell below and to the right of the first row and column must match its upper-left neighbour.' }]
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      const above = matrix[r - 1][c - 1]
      const here = matrix[r][c]
      const same = here === above
      frames.push({ phase: same ? 'check' : 'fail', cell: [r, c], pair: [[r - 1, c - 1], [r, c]], activeLine: L(same ? 'if (matrix[r][c]' : 'return false'), pythonLine: P(same ? 'if matrix[r][c]' : 'return False'),
        why: same
          ? `(${r}, ${c}) lies on the same diagonal as (${r - 1}, ${c - 1}), so both must hold ${above}. They do, so this diagonal is still constant.`
          : `(${r}, ${c}) lies on the same diagonal as (${r - 1}, ${c - 1}). It holds ${here} where ${above} is required, so this diagonal changes value. The check stops here and the function returns false.`,
        compare: { left: { label: `(${r}, ${c})`, value: here }, right: { label: `(${r - 1}, ${c - 1})`, value: above }, op: same ? '=' : '≠', verdict: same ? 'Equal: the diagonal stays constant.' : 'Different: the matrix is not Toeplitz.' },
        message: same ? `(${r}, ${c}) = ${here} equals (${r - 1}, ${c - 1}) = ${above}.` : `(${r}, ${c}) = ${here} but (${r - 1}, ${c - 1}) = ${above}: this diagonal changes value.` })
      if (!same) return { input: matrix, result: false, frames }
    }
  }
  frames.push({ phase: 'done', cell: null, pair: null, result: true, activeLine: L('return true'), pythonLine: P('return True'),
    why: 'Both loops have run to the end without a mismatch, so they stop normally. Every diagonal is constant, and the function returns true.',
    message: 'Every diagonal is constant, so the matrix is Toeplitz.' })
  return { input: matrix, result: true, frames }
}
