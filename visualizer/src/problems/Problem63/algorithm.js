// Route counts with obstacles: a blocked cell holds 0 routes, and every open cell sums the routes above and to its left.

export const phases = [
  { id: 'init', label: 'Start cell', description: 'The start cell is open, so it begins with one route.' },
  { id: 'obstacle', label: 'Blocked cell', description: 'A blocked cell can never be entered, so it holds 0 routes and cuts off routes through it.' },
  { id: 'fill', label: 'Add routes from above and left', description: 'An open cell can be entered from above or from the left. Its count is the sum of those cells.' },
  { id: 'done', label: 'Complete', description: 'The bottom-right cell holds the number of routes that avoid every obstacle.' },
  { id: 'blocked-end', label: 'Blocked start or end', description: 'If the start or the end is blocked, no route exists, so the answer is 0.' },
]

// Visual limit: the drawing shows every cell, so this visualizer accepts grids up to 12 × 12.
// The official limit is 1 to 100 rows and columns, with cells that are 0 (open) or 1 (blocked).
export const VISUAL_LIMIT = 12

export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON object with obstacleGrid, for example {"obstacleGrid": [[0, 0], [0, 0]]}.')
  }
  const grid = value?.obstacleGrid
  if (!Array.isArray(grid) || grid.length === 0 || !Array.isArray(grid[0]) || grid[0].length === 0) {
    throw new Error('obstacleGrid must be a non-empty rectangle of 0 and 1 values.')
  }
  const width = grid[0].length
  if (grid.length > 100 || width > 100) throw new Error('The grid may have at most 100 rows and 100 columns.')
  if (!grid.every(row => Array.isArray(row) && row.length === width && row.every(cell => cell === 0 || cell === 1))) {
    throw new Error('Every row must have the same length, and every cell must be 0 (open) or 1 (blocked).')
  }
  if (grid.length > VISUAL_LIMIT || width > VISUAL_LIMIT) {
    throw new Error(`Visual limit: this drawing shows grids up to ${VISUAL_LIMIT} × ${VISUAL_LIMIT}. The official limit is 100 × 100.`)
  }
  return { obstacleGrid: grid.map(row => [...row]) }
}

export function buildTrace({ obstacleGrid }) {
  const frames = []
  const m = obstacleGrid.length
  const n = obstacleGrid[0].length
  const dp = Array.from({ length: m }, () => Array(n).fill(0))
  const snapshot = () => dp.map(row => [...row])
  const frame = fields => frames.push({ m, n, dp: snapshot(), r: -1, c: -1, above: null, left: null, value: null, why: null, compare: null, ...fields })

  if (obstacleGrid[0][0] === 1 || obstacleGrid[m - 1][n - 1] === 1) {
    const where = obstacleGrid[0][0] === 1 ? 'start' : 'end'
    frame({ phase: 'blocked-end', activeLine: 3,
      why: `The ${where} cell is blocked, so every route must pass through it and none can start or finish. The answer is 0 without filling the table.`,
      compare: { left: { label: `${obstacleGrid[0][0] === 1 ? 'start' : 'end'} cell`, value: 1 }, right: { label: 'blocked', value: 1 }, op: '=', verdict: 'That cell is blocked, so no route passes.' }, r: where === 'start' ? 0 : m - 1, c: where === 'start' ? 0 : n - 1, value: 0,
      message: `The ${where} cell is blocked, so there are 0 routes.` })
    frame({ phase: 'done', activeLine: 3, why: 'The blocked-cell check has already fixed the answer at 0, so the table is never built and the function returns 0.', r: m - 1, c: n - 1, value: 0, message: 'Return 0 from the check above.' })
    return { input: { obstacleGrid: obstacleGrid.map(row => [...row]) }, result: 0, frames }
  }

  dp[0][0] = 1
  frame({ phase: 'init', activeLine: 5, why: `The start cell (0, 0) is open and is where every route begins, so it is given one route before any other cell is filled.`, r: 0, c: 0, value: 1, message: 'The start cell is open. It begins with one route.' })

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (r === 0 && c === 0) continue
      if (obstacleGrid[r][c] === 1) {
        dp[r][c] = 0
        frame({ phase: 'obstacle', activeLine: 9, r, c, value: 0,
        why: `Cell (${r}, ${c}) is blocked, so no route can enter it. Its count is forced to 0, and it passes no routes on to the cells to its right or below.`,
        compare: { left: { label: `grid[${r}][${c}]`, value: 1 }, right: { label: 'blocked', value: 1 }, op: '=', verdict: 'Blocked, so this cell holds 0 routes.' }, message: `dp[${r}][${c}] is blocked, so it holds 0 routes.` })
        continue
      }
      const above = r > 0 ? dp[r - 1][c] : 0
      const left = c > 0 ? dp[r][c - 1] : 0
      dp[r][c] = above + left
      frame({ phase: 'fill', activeLine: 10, r, c, above, left, value: dp[r][c],
        why: `Cell (${r}, ${c}) is reached from above (${above} routes) or from the left (${left} routes). Those two groups are disjoint, so the counts add to ${dp[r][c]}.`,
        message: `dp[${r}][${c}] = ${above} (above) + ${left} (left) = ${dp[r][c]}.` })
    }
  }

  const result = dp[m - 1][n - 1]
  frame({ phase: 'done', activeLine: 11, why: `The bottom-right cell (${m - 1}, ${n - 1}) collects every route that reaches it from above or the left, and that total is ${result}.`, r: m - 1, c: n - 1, value: result, message: `Bottom-right cell = ${result}. There are ${result} routes that avoid the obstacles.` })
  return { input: { obstacleGrid: obstacleGrid.map(row => [...row]) }, result, frames }
}

export const code = [
  'FUNCTION uniquePathsWithObstacles(grid)',
  '  m ← rows, n ← columns',
  '  IF grid[0][0] = 1 OR grid[m-1][n-1] = 1 THEN RETURN 0',
  '  dp ← m × n table filled with 0',
  '  dp[0][0] ← 1',
  '  FOR r FROM 0 TO m - 1',
  '    FOR c FROM 0 TO n - 1',
  '      IF (r, c) is the start THEN CONTINUE',
  '      IF grid[r][c] = 1 THEN dp[r][c] ← 0',
  '      ELSE dp[r][c] ← dp[r-1][c] (if any) + dp[r][c-1] (if any)',
  '  RETURN dp[m-1][n-1]',
]

export const python = `def unique_paths_with_obstacles(grid):
    m, n = len(grid), len(grid[0])
    if grid[0][0] == 1 or grid[m - 1][n - 1] == 1:
        return 0
    dp = [[0] * n for _ in range(m)]
    dp[0][0] = 1
    for r in range(m):
        for c in range(n):
            if r == 0 and c == 0:
                continue
            if grid[r][c] == 1:
                dp[r][c] = 0
            else:
                above = dp[r - 1][c] if r > 0 else 0
                left = dp[r][c - 1] if c > 0 else 0
                dp[r][c] = above + left
    return dp[m - 1][n - 1]`

// Pseudocode line -> Python line for every line that a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 11, 10: 16, 11: 17 }
