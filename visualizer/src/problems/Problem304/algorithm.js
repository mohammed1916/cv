// Immutable 2D range sum with a padded prefix table.
// sums[r][c] is the sum of the top-left r by c block. A query subtracts the strips above and left of the
// rectangle, then adds back the top-left corner that was subtracted twice.

// Visual limit for this view only: the solver itself is not limited.
export const MAX_VISUAL_SIDE = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Create a padded (m+1) by (n+1) table of zeros. Row 0 and column 0 stay zero.' },
  { id: 'build', label: 'Build', description: 'Fill each cell: its block sum is the cell value plus the blocks above and left, minus the overlap.' },
  { id: 'query', label: 'Query', description: 'Inclusion-exclusion: take the bottom-right block, remove the two strips, add back the overlap.' },
  { id: 'done', label: 'Complete', description: 'The rectangle sum is returned.' },
]

// Official constraints: 1 <= m, n <= 200, -10^4 <= matrix[i][j] <= 10^4, and the query lies inside the matrix.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use a rectangular numeric matrix plus row1, col1, row2, col2.')
  }
  const { matrix } = parsed ?? {}
  if (!Array.isArray(matrix) || matrix.length === 0 || !Array.isArray(matrix[0]) || matrix[0].length === 0) {
    throw new Error('Use a rectangular numeric matrix plus row1, col1, row2, col2.')
  }
  const m = matrix.length
  const n = matrix[0].length
  if (m > 200 || n > 200) throw new Error('Official constraint: 1 <= m, n <= 200.')
  if (!matrix.every(row => Array.isArray(row) && row.length === n && row.every(value => Number.isInteger(value) && value >= -10000 && value <= 10000))) {
    throw new Error('Use a rectangular matrix of integers from -10^4 to 10^4.')
  }
  const row1 = parsed.row1 ?? 0
  const col1 = parsed.col1 ?? 0
  const row2 = parsed.row2 ?? m - 1
  const col2 = parsed.col2 ?? n - 1
  if (![row1, col1, row2, col2].every(Number.isInteger) || row1 < 0 || col1 < 0 || row2 < row1 || col2 < col1 || row2 >= m || col2 >= n) {
    throw new Error('Query bounds must satisfy 0 <= row1 <= row2 < m and 0 <= col1 <= col2 < n.')
  }
  if (m > MAX_VISUAL_SIDE || n > MAX_VISUAL_SIDE) throw new Error(`Visual limit: this view shows at most ${MAX_VISUAL_SIDE} rows and columns.`)
  return { matrix: matrix.map(row => [...row]), row1, col1, row2, col2 }
}

export function buildTrace({ matrix, row1, col1, row2, col2 }) {
  const m = matrix.length
  const n = matrix[0].length
  const sums = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  const frames = []
  const snap = fields => frames.push({ matrix, row1, col1, row2, col2, sums: sums.map(row => [...row]), active: null, result: null, ...fields })

  snap({ phase: 'init', activeLine: 4, why: `We do this step and repeat it until every cell of the ${m} by ${n} matrix has its block sum. The table is still all zeros, so no block has been counted yet.`,
    message: 'Create a padded table of zeros. Row 0 and column 0 are the empty prefix.' })
  for (let r = 0; r < m; r += 1) {
    for (let c = 0; c < n; c += 1) {
      sums[r + 1][c + 1] = matrix[r][c] + sums[r][c + 1] + sums[r + 1][c] - sums[r][c]
      snap({ phase: 'build', activeLine: 7, active: { row: r + 1, column: c + 1 },
        why: `Block sums[${r + 1}][${c + 1}] covers rows 0..${r} and columns 0..${c}. Start from its own value ${matrix[r][c]}, add the block above (${sums[r][c + 1]}) and the block to the left (${sums[r + 1][c]}), then take away the corner (${sums[r][c]}) that both already counted.`,
        message: `sums[${r + 1}][${c + 1}] = ${matrix[r][c]} + ${sums[r][c + 1]} + ${sums[r + 1][c]} - ${sums[r][c]} = ${sums[r + 1][c + 1]}.` })
    }
  }

  const result = sums[row2 + 1][col2 + 1] - sums[row1][col2 + 1] - sums[row2 + 1][col1] + sums[row1][col1]
  snap({ phase: 'query', activeLine: 9, active: { row: row2 + 1, column: col2 + 1 }, result,
    why: `The query is answered from the finished table. Start with the block ending at row ${row2}, column ${col2} (value ${sums[row2 + 1][col2 + 1]}). Remove the strip above (${sums[row1][col2 + 1]}) and the strip to the left (${sums[row2 + 1][col1]}), then add back the corner (${sums[row1][col1]}) that was removed twice.`,
    message: `Inclusion-exclusion: ${sums[row2 + 1][col2 + 1]} - ${sums[row1][col2 + 1]} - ${sums[row2 + 1][col1]} + ${sums[row1][col1]} = ${result}.` })
  snap({ phase: 'done', activeLine: 9, active: null, result,
    why: `The loop stops here because every cell has been filled, so the table is complete. The rectangle sum ${result} is returned.`,
    message: `Rectangle sum (rows ${row1}..${row2}, columns ${col1}..${col2}) = ${result}.` })
  return { input: { matrix, row1, col1, row2, col2 }, result, frames }
}

export const code = [
  'class NumMatrix',
  '  FUNCTION init(matrix)',
  '    m ← rows(matrix), n ← columns(matrix)',
  '    sums ← (m + 1) by (n + 1) table of zeros',
  '    FOR r FROM 0 TO m - 1',
  '      FOR c FROM 0 TO n - 1',
  '        sums[r+1][c+1] ← matrix[r][c] + sums[r][c+1] + sums[r+1][c] - sums[r][c]',
  '  FUNCTION sumRegion(row1, col1, row2, col2)',
  '    RETURN sums[row2+1][col2+1] - sums[row1][col2+1] - sums[row2+1][col1] + sums[row1][col1]',
]

export const python = `class NumMatrix:
    def __init__(self, matrix):
        m, n = len(matrix), len(matrix[0])
        self.sums = [[0] * (n + 1) for _ in range(m + 1)]
        for r in range(m):
            for c in range(n):
                self.sums[r + 1][c + 1] = matrix[r][c] + self.sums[r][c + 1] + self.sums[r + 1][c] - self.sums[r][c]
    def sumRegion(self, row1, col1, row2, col2):
        s = self.sums
        return s[row2 + 1][col2 + 1] - s[row1][col2 + 1] - s[row2 + 1][col1] + s[row1][col1]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10 }
