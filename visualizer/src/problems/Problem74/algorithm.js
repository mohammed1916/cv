// Binary search over flat indices 0 .. rows*cols - 1. Flat index k maps to row floor(k / cols), column k mod cols.
export const phases = [
  { id: 'init', label: 'Bounds', description: 'Set lo to the first flat index and hi to the last flat index.' },
  { id: 'calc', label: 'Middle', description: 'Take the middle flat index and convert it to a row and a column.' },
  { id: 'compare', label: 'Compare', description: 'Read the middle value and compare it with the target.' },
  { id: 'found', label: 'Found', description: 'The middle value equals the target, so the answer is true.' },
  { id: 'lo', label: 'Search right', description: 'The middle value is too small, so every index up to mid cannot hold the target.' },
  { id: 'hi', label: 'Search left', description: 'The middle value is too large, so every index from mid onward cannot hold the target.' },
  { id: 'not_found', label: 'Not found', description: 'The window is empty, so the target is not in the matrix.' },
]

// Input: first line is the matrix as JSON rows, second line is the target integer.
// Assumed official rules (verify): 1 to 100 rows and columns, values and target from -10^4 to 10^4,
// every row strictly increasing and each row starts after the previous row ends.
export function parseInput(text) {
  const lines = String(text ?? '').replace(/\r/g, '').trim().split('\n')
  if (lines.length !== 2) throw new Error('Enter the matrix as JSON on line 1 and the target on line 2.')
  let matrix
  try {
    matrix = JSON.parse(lines[0])
  } catch {
    throw new Error('The matrix must be JSON rows, for example [[1,3],[5,7]].')
  }
  const target = Number(lines[1].trim())
  if (!Number.isInteger(target) || target < -10000 || target > 10000) throw new Error('The target must be an integer from -10000 to 10000.')
  if (!Array.isArray(matrix) || matrix.length < 1 || matrix.length > 100) throw new Error('The matrix must have 1 to 100 rows.')
  const width = Array.isArray(matrix[0]) ? matrix[0].length : 0
  if (width < 1 || width > 100) throw new Error('Each row must have 1 to 100 columns.')
  let previous = null
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== width) throw new Error('Every row must have the same length.')
    for (let c = 0; c < row.length; c++) {
      const value = row[c]
      if (!Number.isInteger(value) || value < -10000 || value > 10000) throw new Error('Matrix values must be integers from -10000 to 10000.')
      if (previous !== null && value <= previous) throw new Error('The matrix must be globally sorted in strictly ascending order.')
      previous = value
    }
  }
  return { matrix, target }
}

export function buildTrace({ matrix, target }) {
  const rows = matrix.length
  const cols = matrix[0].length
  const frames = []
  let lo = 0
  let hi = rows * cols - 1
  const push = fields => frames.push({ lo, hi, compare: null, why: null, ...fields })

  push({ phase: 'init', mid: -1, r: -1, c: -1, value: null, activeLine: 3,
    why: `The ${rows * cols} cells read as one sorted run, so a single window from ${lo} to ${hi} can cover all of them.`,
    message: `Flat indices run from ${lo} to ${hi} (${rows} rows × ${cols} columns).` })

  let found = false
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2)
    const r = Math.floor(mid / cols)
    const c = mid % cols
    const value = matrix[r][c]
    push({ phase: 'calc', mid, r, c, value, activeLine: 5,
      why: `Index ${mid} is the midpoint of ${lo} to ${hi}, which points to row ${r}, column ${c}.`,
      message: `mid = ${mid} maps to row ${r}, column ${c}, where the value is ${value}.` })
    if (value === target) {
      push({ phase: 'found', mid, r, c, value, activeLine: 6, why: `${value} sits at row ${r}, column ${c}, exactly where the target ${target} is, so the search stops here.`, compare: { left: { label: 'Middle value', value }, right: { label: 'Target', value: target }, op: '=', verdict: 'Found, so return true.' }, message: `${value} equals the target ${target}: return true.` })
      found = true
      break
    }
    push({ phase: 'compare', mid, r, c, value, activeLine: 6,
      why: `${value} and ${target} decide which side of index ${mid} can still hold the target.`,
      compare: { left: { label: 'Middle value', value }, right: { label: 'Target', value: target }, op: value < target ? '<' : '>', verdict: value < target ? 'Search the right half.' : 'Search the left half.' },
      message: `${value} ${value < target ? 'is less than' : 'is greater than'} ${target}.` })
    if (value < target) {
      lo = mid + 1
      push({ phase: 'lo', mid, r, c, value, activeLine: 7, why: `${value} is below ${target}, so index ${mid} and everything before it are too small. lo moves to ${mid + 1}.`, message: `Move lo to ${lo}: nothing up to index ${mid} can match.` })
    } else {
      hi = mid - 1
      push({ phase: 'hi', mid, r, c, value, activeLine: 8, why: `${value} is above ${target}, so index ${mid} and everything after it are too large. hi moves to ${mid - 1}.`, message: `Move hi to ${hi}: nothing from index ${mid} onward can match.` })
    }
  }

  if (!found) push({ phase: 'not_found', mid: -1, r: -1, c: -1, value: null, activeLine: 9,
    why: `The window from ${lo} to ${hi} holds no index, so ${target} never appears in the matrix.`,
    message: `The window is empty, so ${target} is not in the matrix: return false.` })
  return { input: { matrix, target }, result: found, frames }
}

export const code = [
  'FUNCTION searchMatrix(matrix, target)',
  '  rows ← number of rows, cols ← number of columns',
  '  lo ← 0, hi ← rows × cols − 1',
  '  WHILE lo ≤ hi DO',
  '    mid ← (lo + hi) DIV 2, value ← matrix[mid DIV cols][mid MOD cols]',
  '    IF value = target THEN RETURN true',
  '    ELSE IF value < target THEN lo ← mid + 1',
  '    ELSE hi ← mid − 1',
  '  RETURN false',
]

export const python = `def search_matrix(matrix, target):
    rows, cols = len(matrix), len(matrix[0])
    lo, hi = 0, rows * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = matrix[mid // cols][mid % cols]
        if value == target:
            return True
        elif value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 10, 8: 12, 9: 13 }
