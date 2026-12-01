// Diagonal zigzag: cells with the same row + column form a diagonal d.
// Even diagonals are walked up-right (row decreasing); odd diagonals down-left (row increasing).

export const phases = [
  { id: 'init', label: 'Read matrix', description: 'Measure the matrix and start with an empty result.' },
  { id: 'start', label: 'Start diagonal', description: 'Choose the first cell of diagonal d. The parity of d sets the direction.' },
  { id: 'visit', label: 'Visit cell', description: 'Append the current cell, then step one cell along the diagonal.' },
  { id: 'done', label: 'Complete', description: 'Every cell has been appended once, in zigzag order.' },
]

// Official constraints (checked against the local statement copy):
// 1 <= m, n; m * n <= 10^4; every value is an integer with |value| <= 10^5.
// The empty matrix "[]" is accepted as an authored boundary case, not an official input.
export function parseInput(text) {
  let mat
  try {
    mat = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the matrix as JSON rows, for example [[1,2],[3,4]].')
  }
  if (!Array.isArray(mat) || mat.some(row => !Array.isArray(row))) throw new Error('The matrix must be an array of rows.')
  if (mat.length === 0) return mat
  const n = mat[0].length
  if (n === 0) throw new Error('Each row needs at least one column.')
  if (mat.some(row => row.length !== n)) throw new Error('Every row must have the same number of columns.')
  if (mat.length * n > 10000) throw new Error('The matrix may have at most 10^4 cells.')
  for (const row of mat) {
    for (const value of row) {
      if (!Number.isInteger(value) || Math.abs(value) > 100000) throw new Error('Each value must be an integer between -10^5 and 10^5.')
    }
  }
  return mat
}

// The order in which the walk visits cells, as [row, col] pairs. The scene uses it to label cells.
export function visitOrder(rows, cols) {
  const cells = []
  for (let d = 0; d < rows + cols - 1; d++) {
    if (d % 2 === 0) {
      let r = Math.min(d, rows - 1)
      let c = d - r
      while (r >= 0 && c < cols) { cells.push([r, c]); r -= 1; c += 1 }
    } else {
      let r = Math.max(0, d - (cols - 1))
      let c = d - r
      while (r < rows && c >= 0) { cells.push([r, c]); r += 1; c -= 1 }
    }
  }
  return cells
}

export function buildTrace(mat) {
  const frames = []
  const result = []
  const push = fields => frames.push({ d: null, dir: null, r: null, c: null, why: null, compare: null, ...fields, result: [...result] })

  if (mat.length === 0) {
    push({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it until every cell has been appended. An empty matrix has no cells, so the loop never runs.', message: 'Empty matrix: there is nothing to traverse.' })
    push({ phase: 'done', activeLine: 16, why: 'The loop stops here before it starts because there are no cells. The result stays empty.', message: 'Done. The result is empty.' })
    return { input: mat, result: [], frames }
  }

  const m = mat.length
  const n = mat[0].length
  const diagonals = m + n - 1
  push({ phase: 'init', activeLine: 3, why: `We do this step and repeat it until every diagonal has been walked. The ${m} row(s) and ${n} column(s) make ${diagonals} diagonals, numbered 0 to ${diagonals - 1}, where a diagonal holds the cells with the same row + column.`, message: `The matrix has ${m} row(s) and ${n} column(s), so there are ${diagonals} diagonals.` })

  for (let d = 0; d < diagonals; d++) {
    if (d % 2 === 0) {
      let r = Math.min(d, m - 1)
      let c = d - r
      push({ phase: 'start', activeLine: 7, d, dir: 'up-right', r, c,
        why: `Diagonal ${d} is even, so the walk goes up-right. Its first cell is (${r},${c}), the lowest row on this diagonal that fits inside the matrix.`,
        compare: { left: { label: 'd mod 2', value: d % 2 }, right: { label: 'Even test', value: 0 }, op: '=', verdict: 'Even, so this diagonal goes up-right.' },
        message: `Diagonal ${d} is even, so walk up-right from (${r},${c}).` })
      while (r >= 0 && c < n) {
        result.push(mat[r][c])
        push({ phase: 'visit', activeLine: 9, d, dir: 'up-right', r, c,
          why: `Append ${mat[r][c]} from (${r},${c}) because the zigzag reaches this cell now. The next cell on this diagonal is (${r - 1},${c + 1}).`,
          message: `Append ${mat[r][c]} from (${r},${c}).` })
        r -= 1
        c += 1
      }
      push({ phase: 'visit', activeLine: 8, d, dir: 'up-right', r, c,
        why: `The walk stops here because (${r},${c}) is outside the matrix: ${r < 0 ? `row ${r} is above the top edge` : `column ${c} is past the right edge`}. Diagonal ${d} is finished.`,
        message: `Diagonal ${d} is done.` })
    } else {
      let r = Math.max(0, d - (n - 1))
      let c = d - r
      push({ phase: 'start', activeLine: 12, d, dir: 'down-left', r, c,
        why: `Diagonal ${d} is odd, so the walk goes down-left. Its first cell is (${r},${c}), the top-most cell on this diagonal that fits inside the matrix.`,
        compare: { left: { label: 'd mod 2', value: d % 2 }, right: { label: 'Even test', value: 0 }, op: '≠', verdict: 'Odd, so this diagonal goes down-left.' },
        message: `Diagonal ${d} is odd, so walk down-left from (${r},${c}).` })
      while (r < m && c >= 0) {
        result.push(mat[r][c])
        push({ phase: 'visit', activeLine: 14, d, dir: 'down-left', r, c,
          why: `Append ${mat[r][c]} from (${r},${c}) because the zigzag reaches this cell now. The next cell on this diagonal is (${r + 1},${c - 1}).`,
          message: `Append ${mat[r][c]} from (${r},${c}).` })
        r += 1
        c -= 1
      }
      push({ phase: 'visit', activeLine: 13, d, dir: 'down-left', r, c,
        why: `The walk stops here because (${r},${c}) is outside the matrix: ${r >= m ? `row ${r} is below the bottom edge` : `column ${c} is left of the first column`}. Diagonal ${d} is finished.`,
        message: `Diagonal ${d} is done.` })
    }
  }

  push({ phase: 'done', activeLine: 16, why: `The loop stops here because d has reached ${diagonals - 1}, the last diagonal. Every cell has been appended once, so the result holds ${result.length} values.`, message: `Done. ${result.length} values in zigzag order.` })
  return { input: mat, result: [...result], frames }
}

export const code = [
  'FUNCTION findDiagonalOrder(mat)',
  '  IF mat is empty THEN RETURN []',
  '  m ← number of rows, n ← number of columns',
  '  result ← empty list',
  '  FOR d FROM 0 TO m + n - 2',
  '    IF d is even THEN',
  '      r ← min(d, m - 1), c ← d - r',
  '      WHILE r ≥ 0 AND c < n',
  '        APPEND mat[r][c] TO result',
  '        r ← r - 1, c ← c + 1',
  '    ELSE',
  '      r ← max(0, d - (n - 1)), c ← d - r',
  '      WHILE r < m AND c ≥ 0',
  '        APPEND mat[r][c] TO result',
  '        r ← r + 1, c ← c - 1',
  '  RETURN result',
]

export const python = `def find_diagonal_order(mat):
    if not mat or not mat[0]:
        return []
    m, n = len(mat), len(mat[0])
    result = []
    for d in range(m + n - 1):
        if d % 2 == 0:
            r = min(d, m - 1)
            c = d - r
            while r >= 0 and c < n:
                result.append(mat[r][c])
                r -= 1
                c += 1
        else:
            r = max(0, d - (n - 1))
            c = d - r
            while r < m and c >= 0:
                result.append(mat[r][c])
                r += 1
                c -= 1
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 10, 9: 11, 10: 12, 11: 14, 12: 15, 13: 17, 14: 18, 15: 19, 16: 21 }
