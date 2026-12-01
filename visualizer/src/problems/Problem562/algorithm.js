// Dynamic programming over four directions: each cell with a 1 extends the run that ends
// on its left, top, top-left, or top-right neighbour. The answer is the longest run seen.
export const phases = [
  { id: 'initialize', label: 'Allocate tables', description: 'Create four m × n tables of zeros: horizontal, vertical, diagonal, and anti-diagonal.' },
  { id: 'scanning', label: 'Scan cell', description: 'Visit the next cell in row-major order; a 0 cell ends every line through it.' },
  { id: 'horizontal', label: 'Horizontal run', description: 'Extend the run that ends at the left neighbour.' },
  { id: 'vertical', label: 'Vertical run', description: 'Extend the run that ends at the upper neighbour.' },
  { id: 'diagonal', label: 'Diagonal runs', description: 'Extend the diagonal run (top-left) and the anti-diagonal run (top-right).' },
  { id: 'update_max', label: 'Update best', description: 'Keep the largest of the four run lengths seen so far.' },
  { id: 'done', label: 'Complete', description: 'Return the longest line of consecutive ones.' },
]

// Constraints: the statement limits were not available in the local reference, so the solver accepts
// any rectangular 0/1 matrix up to 10000 cells. These limits are unverified and labelled as such.
const CELL_LIMIT = 10000
// Visual limit: every frame copies all four tables, so the step view shows at most 64 cells.
export const VISUAL_CELL_LIMIT = 64

export function parseInput(text) {
  let matrix
  try {
    matrix = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of rows, such as [[1,0],[1,1]].')
  }
  if (!Array.isArray(matrix) || matrix.length === 0) throw new Error('Input must be a non-empty array of rows.')
  if (!matrix.every(row => Array.isArray(row))) throw new Error('Input must be a 2D array.')
  const width = matrix[0].length
  if (width === 0) throw new Error('Each row must contain at least one cell.')
  if (!matrix.every(row => row.length === width)) throw new Error('All rows must have the same length.')
  if (!matrix.every(row => row.every(value => value === 0 || value === 1))) throw new Error('Every cell must be 0 or 1.')
  if (matrix.length * width > CELL_LIMIT) throw new Error(`The matrix may have at most ${CELL_LIMIT} cells (unverified limit).`)
  if (matrix.length * width > VISUAL_CELL_LIMIT) throw new Error(`Visual limit: the step view shows at most ${VISUAL_CELL_LIMIT} cells.`)
  return matrix
}

export function buildTrace(matrix) {
  const frames = []
  const m = matrix.length
  const n = matrix[0].length
  const table = () => Array.from({ length: m }, () => Array(n).fill(0))
  const h = table()
  const v = table()
  const d = table()
  const ad = table()
  let best = 0
  const copy = grid => grid.map(row => [...row])
  const snap = fields => frames.push({
    ...fields,
    best,
    tables: { h: copy(h), v: copy(v), d: copy(d), ad: copy(ad) },
  })

  snap({ phase: 'initialize', activeLine: 3, cell: null, value: null, direction: null, runs: null, why: `We create four ${m} × ${n} tables, one per direction, all zero. Each table will hold the length of the line that ends at each cell.`, compare: null,
    message: `Create four ${m} × ${n} tables of zeros.` })

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const value = matrix[i][j]
      if (value === 0) {
        snap({ phase: 'scanning', activeLine: 7, cell: [i, j], value, direction: null, runs: null,
          why: `Cell [${i},${j}] holds 0, so no line of ones can pass through it. Its tables stay 0 and we move on.`, compare: null,
          message: `Cell [${i},${j}] is 0: every line through it stops here, so skip it.` })
        continue
      }
      snap({ phase: 'scanning', activeLine: 7, cell: [i, j], value, direction: null, runs: null,
        why: `Cell [${i},${j}] holds 1, so it can extend a line. We check each of the four directions from it, starting with the left neighbour.`, compare: null,
        message: `Cell [${i},${j}] is 1: extend the four lines that end here.` })

      h[i][j] = 1 + (j > 0 ? h[i][j - 1] : 0)
      snap({ phase: 'horizontal', activeLine: 8, cell: [i, j], value, direction: 'horizontal', runs: { horizontal: h[i][j] },
        why: `The horizontal run counts the ones to the left, including this cell. The left neighbour's run is ${j > 0 ? h[i][j - 1] : 0}, so the run here is ${h[i][j]}.`, compare: null,
        message: `Horizontal run at [${i},${j}] is ${h[i][j]}.` })

      v[i][j] = 1 + (i > 0 ? v[i - 1][j] : 0)
      snap({ phase: 'vertical', activeLine: 9, cell: [i, j], value, direction: 'vertical', runs: { vertical: v[i][j] },
        why: `The vertical run counts the ones above. The upper neighbour's run is ${i > 0 ? v[i - 1][j] : 0}, so the run here is ${v[i][j]}.`, compare: null,
        message: `Vertical run at [${i},${j}] is ${v[i][j]}.` })

      d[i][j] = 1 + (i > 0 && j > 0 ? d[i - 1][j - 1] : 0)
      snap({ phase: 'diagonal', activeLine: 10, cell: [i, j], value, direction: 'diagonal', runs: { diagonal: d[i][j] },
        why: `The diagonal run follows the top-left neighbour. That run is ${i > 0 && j > 0 ? d[i - 1][j - 1] : 0}, so the diagonal here is ${d[i][j]}.`, compare: null,
        message: `Diagonal run at [${i},${j}] is ${d[i][j]}.` })

      ad[i][j] = 1 + (i > 0 && j < n - 1 ? ad[i - 1][j + 1] : 0)
      snap({ phase: 'diagonal', activeLine: 11, cell: [i, j], value, direction: 'anti-diagonal', runs: { antiDiagonal: ad[i][j] },
        why: `The anti-diagonal run follows the top-right neighbour. That run is ${i > 0 && j < n - 1 ? ad[i - 1][j + 1] : 0}, so the anti-diagonal here is ${ad[i][j]}.`, compare: null,
        message: `Anti-diagonal run at [${i},${j}] is ${ad[i][j]}.` })

      const prevBest = best
      const longestHere = Math.max(h[i][j], v[i][j], d[i][j], ad[i][j])
      best = Math.max(best, h[i][j], v[i][j], d[i][j], ad[i][j])
      snap({ phase: 'update_max', activeLine: 12, cell: [i, j], value, direction: null,
        runs: { horizontal: h[i][j], vertical: v[i][j], diagonal: d[i][j], antiDiagonal: ad[i][j] },
        why: `We compare the longest of the four runs at [${i},${j}] with the best seen so far. Only a longer line replaces the best.`,
        compare: { left: { label: 'Longest run here', value: longestHere }, right: { label: 'Best before', value: prevBest }, op: longestHere > prevBest ? '>' : '<=', verdict: longestHere > prevBest ? 'Longer, so it becomes the new best.' : 'Not longer, so the best stays.' },
        message: `Best is now ${best}.` })
    }
  }

  snap({ phase: 'done', activeLine: 13, cell: null, value: null, direction: null, runs: null, result: best,
    why: `The loop stops here because every cell has been scanned. The longest line of consecutive ones found is ${best}.`, compare: null,
    message: `Done: the longest line of consecutive ones is ${best}.` })
  return { input: matrix, result: best, frames }
}

export const code = [
  'FUNCTION longestLine(mat)',
  '  m ← number of rows, n ← number of columns',
  '  create tables h, v, d, ad of size m × n, filled with 0',
  '  best ← 0',
  '  FOR i ← 0 TO m − 1',
  '    FOR j ← 0 TO n − 1',
  '      IF mat[i][j] = 0 THEN CONTINUE',
  '      h[i][j] ← 1 + h[i][j − 1]',
  '      v[i][j] ← 1 + v[i − 1][j]',
  '      d[i][j] ← 1 + d[i − 1][j − 1]',
  '      ad[i][j] ← 1 + ad[i − 1][j + 1]',
  '      best ← MAX(best, h, v, d, ad)',
  '  RETURN best',
]

export const python = `def longest_line(mat):
    m, n = len(mat), len(mat[0])
    h = [[0] * n for _ in range(m)]
    v = [[0] * n for _ in range(m)]
    d = [[0] * n for _ in range(m)]
    ad = [[0] * n for _ in range(m)]
    best = 0
    for i in range(m):
        for j in range(n):
            if mat[i][j] == 0:
                continue
            h[i][j] = 1 + (h[i][j - 1] if j > 0 else 0)
            v[i][j] = 1 + (v[i - 1][j] if i > 0 else 0)
            d[i][j] = 1 + (d[i - 1][j - 1] if i > 0 and j > 0 else 0)
            ad[i][j] = 1 + (ad[i - 1][j + 1] if i > 0 and j < n - 1 else 0)
            best = max(best, h[i][j], v[i][j], d[i][j], ad[i][j])
    return best`

// Pseudocode line -> Python line. Python line 2 defines m and n; line 3 creates the first table
// (the other three tables sit on Python lines 4 to 6, and line 3 stands for all of them).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 13, 11: 14, 12: 15, 13: 16 }
