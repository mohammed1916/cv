// Dynamic programming: dp[i][j] is the side of the largest all-'1' square whose bottom-right corner is (i, j).
// Official constraints (not verified against local-reference; from problem knowledge):
// 1 <= m, n <= 300, each cell is the string "0" or "1".

export const phases = [
  { id: 'start', label: 'Start', description: 'Check that the matrix is not empty.' },
  { id: 'init', label: 'Prepare table', description: 'Create the dp table of zeros and set the best side to 0.' },
  { id: 'scan', label: 'Visit cell', description: 'Visit the next cell (i, j) in row-major order.' },
  { id: 'skip', label: 'Zero cell', description: 'A "0" cell cannot end a square, so dp stays 0.' },
  { id: 'edge', label: 'Edge cell', description: 'On the top row or left column, a "1" cell can only form a 1 × 1 square.' },
  { id: 'extend', label: 'Extend square', description: 'Take the smallest of the top, left and diagonal squares, then add this cell.' },
  { id: 'best', label: 'Update best', description: 'Keep the largest side seen so far.' },
  { id: 'done', label: 'Complete', description: 'Return the area of the largest square.' },
]

// Input text: a JSON array of rows, each row an array of "0" or "1" strings.
export function parseInput(text) {
  let matrix
  try { matrix = JSON.parse(String(text ?? '').trim()) } catch { throw new Error('Enter a JSON array of rows, for example [["1","0"],["1","1"]].') }
  if (!Array.isArray(matrix)) throw new Error('The matrix must be a JSON array of rows.')
  if (matrix.length === 0) return matrix
  if (matrix.length > 300) throw new Error('The matrix may have at most 300 rows.')
  if (!Array.isArray(matrix[0]) || matrix[0].length === 0) throw new Error('Each row must be a non-empty array.')
  const width = matrix[0].length
  if (width > 300) throw new Error('Each row may have at most 300 columns.')
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== width) throw new Error('Every row must have the same length.')
    if (!row.every(cell => cell === '0' || cell === '1')) throw new Error('Cells must be the strings "0" or "1".')
  }
  return matrix
}

export function buildTrace(matrix) {
  const frames = []
  const push = fields => frames.push({ matrix, ...fields })
  if (matrix.length === 0) {
    push({ phase: 'start', i: null, j: null, dp: [], best: 0, bestAt: null, activeLine: 2, message: 'Empty matrix: the largest square has area 0.' })
    push({ phase: 'done', i: null, j: null, dp: [], best: 0, bestAt: null, result: 0, activeLine: 10, message: 'Return 0.' })
    return { input: matrix, result: 0, frames }
  }

  const m = matrix.length
  const n = matrix[0].length
  push({ phase: 'start', i: null, j: null, dp: null, best: 0, bestAt: null, activeLine: 2, message: `Matrix ${m} × ${n}, not empty.` })

  const dp = Array.from({ length: m }, () => Array(n).fill(0))
  let best = 0
  let bestAt = null
  const snapshot = () => dp.map(row => [...row])
  push({ phase: 'init', i: null, j: null, dp: snapshot(), best, bestAt, activeLine: 3, message: `dp is ${m} × ${n} zeros; best side = 0.` })

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      push({ phase: 'scan', i, j, dp: snapshot(), best, bestAt, activeLine: 5, message: `Visit cell (${i}, ${j}) = "${matrix[i][j]}".` })
      if (matrix[i][j] !== '1') {
        push({ phase: 'skip', i, j, dp: snapshot(), best, bestAt, activeLine: 6, message: `Cell (${i}, ${j}) is "0", so dp[${i}][${j}] stays 0.` })
        continue
      }
      if (i === 0 || j === 0) {
        dp[i][j] = 1
        push({ phase: 'edge', i, j, dp: snapshot(), best, bestAt, activeLine: 7, message: `Edge cell (${i}, ${j}): dp = 1.` })
      } else {
        const top = dp[i - 1][j]
        const left = dp[i][j - 1]
        const diag = dp[i - 1][j - 1]
        dp[i][j] = Math.min(top, left, diag) + 1
        push({ phase: 'extend', i, j, top, left, diag, dp: snapshot(), best, bestAt, activeLine: 8,
          message: `(${i}, ${j}): min(top ${top}, left ${left}, diagonal ${diag}) + 1 = ${dp[i][j]}.` })
      }
      if (dp[i][j] > best) {
        best = dp[i][j]
        bestAt = { i, j, side: best }
      }
      push({ phase: 'best', i, j, dp: snapshot(), best, bestAt, activeLine: 9, message: `Best side is now ${best}.` })
    }
  }

  push({ phase: 'done', i: null, j: null, dp: snapshot(), best, bestAt, result: best * best, activeLine: 10,
    message: `Largest square side ${best}, area ${best * best}.` })
  return { input: matrix, result: best * best, frames }
}

export const code = [
  'FUNCTION maximalSquare(matrix)',
  '  IF matrix is empty THEN RETURN 0',
  '  m, n ← dimensions; dp ← m × n zeros; best ← 0',
  '  FOR i ← 0 TO m − 1',
  '    FOR j ← 0 TO n − 1',
  '      IF matrix[i][j] = "1" THEN',
  '        IF i = 0 OR j = 0 THEN dp[i][j] ← 1',
  '        ELSE dp[i][j] ← min(top, left, diagonal) + 1',
  '        best ← max(best, dp[i][j])',
  '  RETURN best × best',
]

export const python = `def maximal_square(matrix):
    if not matrix or not matrix[0]:
        return 0
    m, n = len(matrix), len(matrix[0])
    dp = [[0] * n for _ in range(m)]
    best = 0
    for i in range(m):
        for j in range(n):
            if matrix[i][j] == '1':
                if i == 0 or j == 0:
                    dp[i][j] = 1
                else:
                    dp[i][j] = min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1
                best = max(best, dp[i][j])
    return best * best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 8, 6: 9, 7: 10, 8: 13, 9: 14, 10: 15 }
