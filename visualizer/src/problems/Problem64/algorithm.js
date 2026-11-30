// Cheapest right/down route: each cell stores its own cost plus the cheaper of the cells above and to its left.

export const phases = [
  { id: 'init', label: 'Copy the costs', description: 'Start the table as a copy of the cost grid. Each cell will hold the cheapest total cost to reach it.' },
  { id: 'fill-row', label: 'First row', description: 'The top row can only be reached from the left, so its costs accumulate along the row.' },
  { id: 'fill-col', label: 'First column', description: 'The left column can only be reached from above, so its costs accumulate down the column.' },
  { id: 'fill', label: 'Cheaper predecessor', description: 'Add the cell cost to the cheaper of the cell above and the cell to the left.' },
  { id: 'done', label: 'Complete', description: 'The bottom-right cell holds the cheapest total cost.' },
]

// Visual limit: the drawing shows every table cell, so this visualizer accepts grids up to 12 × 12.
// The official limit is 1 to 200 rows and columns, with costs from 0 to 200.
export const VISUAL_LIMIT = 12

export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON object with grid, for example {"grid": [[1, 3], [1, 5]]}.')
  }
  const grid = value?.grid
  if (!Array.isArray(grid) || grid.length === 0 || !Array.isArray(grid[0]) || grid[0].length === 0) {
    throw new Error('grid must be a non-empty rectangle of non-negative integers.')
  }
  const width = grid[0].length
  if (grid.length > 200 || width > 200) throw new Error('The grid may have at most 200 rows and 200 columns.')
  if (!grid.every(row => Array.isArray(row) && row.length === width && row.every(cost => Number.isInteger(cost) && cost >= 0 && cost <= 200))) {
    throw new Error('Every row must have the same length, and every cost must be an integer from 0 to 200.')
  }
  if (grid.length > VISUAL_LIMIT || width > VISUAL_LIMIT) {
    throw new Error(`Visual limit: this drawing shows grids up to ${VISUAL_LIMIT} × ${VISUAL_LIMIT}. The official limit is 200 × 200.`)
  }
  return { grid: grid.map(row => [...row]) }
}

export function buildTrace({ grid }) {
  const frames = []
  const m = grid.length
  const n = grid[0].length
  const dp = grid.map(row => [...row])
  const snapshot = () => dp.map(row => [...row])
  const frame = fields => frames.push({ m, n, dp: snapshot(), r: -1, c: -1, cost: null, above: null, left: null, best: null, value: null, compare: null, ...fields })

  frame({ why: 'The cheapest total for each cell builds on its neighbours, so the table starts from the cost grid.', phase: 'init', activeLine: 3, value: dp[0][0], message: `Start the ${m} × ${n} table as a copy of the costs.` })

  for (let c = 1; c < n; c++) {
    const left = dp[0][c - 1]
    dp[0][c] += left
    frame({ why: `Cell (0, ${c}) can only be entered from the left, so its total is its cost ${grid[0][c]} plus the running total ${left}.`, phase: 'fill-row', activeLine: 5, r: 0, c, cost: grid[0][c], left, value: dp[0][c],
      message: `dp[0][${c}] = ${grid[0][c]} (cost) + ${left} (left) = ${dp[0][c]}.` })
  }

  for (let r = 1; r < m; r++) {
    const above = dp[r - 1][0]
    dp[r][0] += above
    frame({ why: `Cell (${r}, 0) can only be entered from above, so its total is its cost ${grid[r][0]} plus the running total ${above}.`, phase: 'fill-col', activeLine: 7, r, c: 0, cost: grid[r][0], above, value: dp[r][0],
      message: `dp[${r}][0] = ${grid[r][0]} (cost) + ${above} (above) = ${dp[r][0]}.` })
  }

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      const above = dp[r - 1][c]
      const left = dp[r][c - 1]
      const best = Math.min(above, left)
      dp[r][c] += best
      frame({ why: `Cell (${r}, ${c}) can be entered from above (${above}) or from the left (${left}), so the cheaper of those two totals is used.`, compare: { left: { label: 'Above', value: above }, right: { label: 'Left', value: left }, op: above <= left ? '<=' : '>', verdict: above <= left ? 'Above is cheaper or equal, so take it.' : 'Left is cheaper, so take it.' }, phase: 'fill', activeLine: 10, r, c, cost: grid[r][c], above, left, best, value: dp[r][c],
        message: `dp[${r}][${c}] = ${grid[r][c]} (cost) + min(${above} above, ${left} left) = ${dp[r][c]}.` })
    }
  }

  const result = dp[m - 1][n - 1]
  frame({ why: `Cell (${m - 1}, ${n - 1}) is the destination, and its total ${result} is the cheapest over all right and down routes.`, phase: 'done', activeLine: 11, r: m - 1, c: n - 1, value: result, message: `Cheapest total = ${result}.` })
  return { input: { grid: grid.map(row => [...row]) }, result, frames }
}

export const code = [
  'FUNCTION minPathSum(grid)',
  '  m ← rows, n ← columns',
  '  dp ← copy of grid',
  '  FOR c FROM 1 TO n - 1',
  '    dp[0][c] ← dp[0][c] + dp[0][c-1]',
  '  FOR r FROM 1 TO m - 1',
  '    dp[r][0] ← dp[r][0] + dp[r-1][0]',
  '  FOR r FROM 1 TO m - 1',
  '    FOR c FROM 1 TO n - 1',
  '      dp[r][c] ← dp[r][c] + MIN(dp[r-1][c], dp[r][c-1])',
  '  RETURN dp[m-1][n-1]',
]

export const python = `def min_path_sum(grid):
    m, n = len(grid), len(grid[0])
    dp = [row[:] for row in grid]
    for c in range(1, n):
        dp[0][c] += dp[0][c - 1]
    for r in range(1, m):
        dp[r][0] += dp[r - 1][0]
    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] += min(dp[r - 1][c], dp[r][c - 1])
    return dp[m - 1][n - 1]`

// Pseudocode line -> Python line for every line that a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11 }
