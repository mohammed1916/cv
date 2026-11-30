// Each cell's route count is the sum of the counts above it and to its left.

export const phases = [
  { id: 'init', label: 'First row and column', description: 'Every cell in the top row or left column has exactly one route, so the table starts filled with 1.' },
  { id: 'fill', label: 'Add routes from above and left', description: 'A cell is reached from above or from the left, so its count is the sum of those two cells.' },
  { id: 'done', label: 'Complete', description: 'The bottom-right cell holds the number of routes.' },
]

// Visual limit: the drawing shows every table cell, so this visualizer accepts grids up to 12 × 12.
// The official limit is 1 to 100 rows and columns, and the answer is at most 2 × 10^9.
export const VISUAL_LIMIT = 12

export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON object with m and n, for example {"m": 3, "n": 7}.')
  }
  const { m, n } = value ?? {}
  if (!Number.isInteger(m) || m < 1 || m > 100) throw new Error('m must be an integer from 1 to 100.')
  if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('n must be an integer from 1 to 100.')
  if (m > VISUAL_LIMIT || n > VISUAL_LIMIT) {
    throw new Error(`Visual limit: this drawing shows grids up to ${VISUAL_LIMIT} × ${VISUAL_LIMIT}. The official limit is 100 × 100.`)
  }
  return { m, n }
}

export function buildTrace({ m, n }) {
  const frames = []
  const dp = Array.from({ length: m }, () => Array(n).fill(1))
  const snapshot = () => dp.map(row => [...row])

  frames.push({ phase: 'init', activeLine: 2, why: 'Each top-row or left-column cell is reached in only one way, so those cells start at 1.', compare: null, dp: snapshot(), r: -1, c: -1, above: null, left: null, value: null,
    message: `Start a ${m} × ${n} table. The top row and left column each have one route.` })

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      const above = dp[r - 1][c]
      const left = dp[r][c - 1]
      dp[r][c] = above + left
      frames.push({ phase: 'fill', activeLine: 5, why: `Cell [${r}][${c}] is reached from above (${above} routes) or from the left (${left} routes), so both counts are added.`, compare: null, dp: snapshot(), r, c, above, left, value: dp[r][c],
        message: `dp[${r}][${c}] = ${above} (above) + ${left} (left) = ${dp[r][c]}.` })
    }
  }

  const result = dp[m - 1][n - 1]
  frames.push({ phase: 'done', activeLine: 6, why: 'The bottom-right cell collects every route, so its value is the answer.', compare: null, dp: snapshot(), r: m - 1, c: n - 1, above: null, left: null, value: result,
    message: `Bottom-right cell = ${result}. There are ${result} routes.` })
  return { input: { m, n }, result, frames }
}

export const code = [
  'FUNCTION uniquePaths(m, n)',
  '  dp ← m × n table filled with 1',
  '  FOR r FROM 1 TO m - 1',
  '    FOR c FROM 1 TO n - 1',
  '      dp[r][c] ← dp[r-1][c] + dp[r][c-1]',
  '  RETURN dp[m-1][n-1]',
]

export const python = `def unique_paths(m, n):
    dp = [[1] * n for _ in range(m)]
    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[m - 1][n - 1]`

// Pseudocode line -> Python line for every line that a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
