// Flatten the matrix row by row, then fill the r x c result: cell (i, j) takes flat[i * c + j].
// If m * n differs from r * c, the answer is the original matrix.
export const VISUAL_MAX_CELLS = 36

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the matrix dimensions m and n.' },
  { id: 'check', label: 'Count cells', description: 'Compare m * n with r * c. The reshape is possible only if they are equal.' },
  { id: 'reject', label: 'Keep original', description: 'The cell counts differ, so return the original matrix unchanged.' },
  { id: 'flatten', label: 'Flatten', description: 'Start an empty flat list that will hold the cells in row-major order.' },
  { id: 'read', label: 'Read cell', description: 'Append the next value of the matrix to the flat list.' },
  { id: 'alloc', label: 'Allocate result', description: 'Create an r x c result grid to fill.' },
  { id: 'fill', label: 'Place cell', description: 'Set result[i][j] to flat[i * c + j].' },
  { id: 'done', label: 'Complete', description: 'Return the reshaped matrix.' },
]

// Input: JSON object {"mat": [[...]], "r": int, "c": int}.
// Official constraints: 1 <= m, n <= 100; -1000 <= mat[i][j] <= 1000; 1 <= r, c <= 300 (checked against local-reference raw text).
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"mat": [[1,2],[3,4]], "r": 1, "c": 4}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Input must be a JSON object with mat, r and c.')
  const { mat, r, c } = data
  if (!Array.isArray(mat) || mat.length < 1 || mat.length > 100) throw new Error('mat must have between 1 and 100 rows.')
  const n = Array.isArray(mat[0]) ? mat[0].length : 0
  if (n < 1 || n > 100) throw new Error('Each row must have between 1 and 100 columns.')
  for (const row of mat) {
    if (!Array.isArray(row) || row.length !== n) throw new Error('mat must be rectangular.')
    for (const value of row) {
      if (!Number.isInteger(value) || value < -1000 || value > 1000) throw new Error('Matrix values must be integers from -1000 to 1000.')
    }
  }
  for (const [name, value] of [['r', r], ['c', c]]) {
    if (!Number.isInteger(value) || value < 1 || value > 300) throw new Error(`${name} must be an integer from 1 to 300.`)
  }
  if (mat.length * n > VISUAL_MAX_CELLS) throw new Error(`Visual limit: the matrix view shows at most ${VISUAL_MAX_CELLS} cells.`)
  if (r * c > VISUAL_MAX_CELLS) throw new Error(`Visual limit: the result view shows at most ${VISUAL_MAX_CELLS} cells.`)
  return { mat, r, c }
}

export function buildTrace({ mat, r, c }) {
  const m = mat.length
  const n = mat[0].length
  const frames = []
  // Snapshot state: each frame copies the flat list and the result grid as they are at that moment.
  let flat = []
  let result = null
  const snapshotResult = () => (result ? result.map(row => [...row]) : null)
  const push = fields => frames.push({
    flat: [...flat], result: snapshotResult(), cell: null, source: null, flatIndex: null, ...fields,
  })

  const countCompare = (left, right) => ({
    left: { label: `${m} × ${n} cells`, value: left }, right: { label: `${r} × ${c} cells`, value: right },
    op: left === right ? '=' : '≠', verdict: left === right ? 'The counts match, so a reshape is possible.' : 'The counts differ, so a reshape is impossible.',
  })
  push({ phase: 'init', activeLine: 2, why: `We read the original size ${m} × ${n} and the target size ${r} × ${c}. Only the number of cells matters for the check.`, compare: null, message: `Original ${m}x${n}, target ${r}x${c}.` })

  if (m * n !== r * c) {
    push({ phase: 'check', activeLine: 3, why: `A reshape keeps every cell, so the cell counts must match. Here ${m} × ${n} = ${m * n} does not equal ${r} × ${c} = ${r * c}.`, compare: countCompare(m * n, r * c), message: `${m} * ${n} = ${m * n} ≠ ${r} * ${c} = ${r * c}.` })
    push({ phase: 'reject', activeLine: 3, why: `The loop never starts and the function stops here, because the counts differ. It returns the original ${m} × ${n} matrix unchanged.`, compare: null, message: 'Cell counts differ: return the original matrix.' })
    const original = mat.map(row => [...row])
    result = original
    push({ phase: 'done', activeLine: 3, why: `The function stops here with the original matrix. No cells were moved.`, compare: null, message: 'Done: the original matrix is returned.' })
    return { input: { mat, r, c }, result: original, frames }
  }

  push({ phase: 'check', activeLine: 3, why: `The counts match: ${m} × ${n} = ${m * n} and ${r} × ${c} = ${r * c}. Every cell has one place in the new shape, so the reshape can proceed.`, compare: countCompare(m * n, r * c), message: `${m} * ${n} = ${m * n} = ${r} * ${c}: reshape is possible.` })
  push({ phase: 'flatten', activeLine: 4, why: 'We first list every cell in row-major order, so the values keep their order when we refill the new shape.', compare: null, message: 'Start an empty flat list.' })
  for (let row = 0; row < m; row++) {
    for (let col = 0; col < n; col++) {
      const value = mat[row][col]
      push({ phase: 'read', activeLine: 6, source: [row, col], why: `We read the next cell in row-major order: mat[${row}][${col}] is ${value}.`, compare: null, message: `Next value is mat[${row}][${col}] = ${value}.` })
      flat = [...flat, value]
      push({ phase: 'read', activeLine: 7, source: [row, col], why: `Appending ${value} keeps its place in the sequence, so the flat list now has ${flat.length} value${flat.length === 1 ? '' : 's'}.`, compare: null, message: `Append ${value}: flat has ${flat.length} values.` })
    }
  }
  result = Array.from({ length: r }, () => Array(c).fill(null))
  push({ phase: 'alloc', activeLine: 8, why: `We create an empty ${r} × ${c} grid to receive the flat values, one row at a time.`, compare: null, message: `Allocate an empty ${r}x${c} result.` })
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const k = i * c + j
      result[i][j] = flat[k]
      push({ phase: 'fill', activeLine: 11, cell: [i, j], flatIndex: k,
        why: `Cell [${i}][${j}] of the new grid takes flat index ${i} × ${c} + ${j} = ${k}, which holds ${flat[k]}.`, compare: null,
        message: `result[${i}][${j}] = flat[${i} * ${c} + ${j}] = flat[${k}] = ${flat[k]}.` })
    }
  }
  push({ phase: 'done', activeLine: 12, why: `The loop stops here because every cell of the ${r} × ${c} grid is filled. The reshaped matrix is complete.`, compare: null, message: 'Done: the reshaped matrix is complete.' })
  return { input: { mat, r, c }, result: snapshotResult(), frames }
}

export const code = [
  'FUNCTION matrixReshape(mat, r, c)',
  '  m, n ← rows and columns of mat',
  '  IF m × n ≠ r × c THEN RETURN mat',
  '  flat ← empty list',
  '  FOR EACH row IN mat',
  '    FOR EACH val IN row',
  '      APPEND val TO flat',
  '  result ← r × c grid',
  '  FOR i FROM 0 TO r − 1',
  '    FOR j FROM 0 TO c − 1',
  '      result[i][j] ← flat[i × c + j]',
  '  RETURN result',
]

export const python = `class Solution:
    def matrixReshape(self, mat, r, c):
        m, n = len(mat), len(mat[0])
        if m * n != r * c:
            return mat
        flat = []
        for row in mat:
            for val in row:
                flat.append(val)
        result = [[0] * c for _ in range(r)]
        for i in range(r):
            for j in range(c):
                result[i][j] = flat[i * c + j]
        return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13, 12: 14 }
