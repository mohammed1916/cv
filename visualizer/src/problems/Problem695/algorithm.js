// Depth-first search from each unvisited land cell. dfs returns the area of the island it explores.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set maxArea to 0 and start with an empty visited set.' },
  { id: 'scan', label: 'Scan cell', description: 'Check the next cell: it must be land and not yet visited to start an island.' },
  { id: 'start', label: 'Start island', description: 'An unvisited land cell starts a new island, so call dfs on it.' },
  { id: 'visit', label: 'Visit land', description: 'dfs marks this land cell visited and adds one to the island area.' },
  { id: 'record', label: 'Record area', description: 'The island is fully explored, so compare its area with maxArea.' },
  { id: 'done', label: 'Complete', description: 'Every cell has been scanned. Return the largest island area.' },
]

// Official constraints: grid is m x n with 1 <= m, n <= 50, and each cell is 0 or 1.
export function parseInput(text) {
  let grid
  try {
    grid = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Grid must be a JSON array of rows, for example [[1,1],[0,1]].')
  }
  if (!Array.isArray(grid) || grid.length === 0 || !grid.every(Array.isArray)) throw new Error('grid must be a 2D array.')
  const cols = grid[0].length
  if (grid.length > 50 || cols < 1 || cols > 50) throw new Error('The grid may have at most 50 rows and 50 columns.')
  if (!grid.every(row => row.length === cols)) throw new Error('Every row must have the same length.')
  if (!grid.every(row => row.every(cell => cell === 0 || cell === 1))) throw new Error('Every cell must be 0 (water) or 1 (land).')
  return grid
}

export function buildTrace(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const ids = new Int16Array(rows * cols).fill(-1)
  const areas = []
  const frames = []
  let maxArea = 0
  let path = []
  let islandId = -1
  const snap = fields => frames.push({
    ...fields, ids: Int16Array.from(ids), areas: [...areas], path: [...path], maxArea, islandId,
  })

  snap({ why: 'Start with no island found yet, so the answer begins at zero.', phase: 'init', cell: null, activeLine: 2, message: `Start on a ${rows} by ${cols} grid. The largest island so far is zero, and no cell is visited yet.` })

  // Recursive DFS that mirrors the pseudocode; the path array shows the live recursion stack.
  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || ids[r * cols + c] !== -1 || grid[r][c] === 0) return 0
    ids[r * cols + c] = islandId
    areas[islandId] += 1
    path = [...path, [r, c]]
    snap({ why: 'Mark this land cell and count it toward its island before looking at its neighbours.', phase: 'visit', cell: [r, c], activeLine: 10, message: `The search marks row ${r}, column ${c} as visited and counts it toward island ${islandId}, which now has ${areas[islandId]} cells.` })
    const area = 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1)
    path = path.slice(0, -1)
    return area
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const value = grid[r][c]
      const unvisited = ids[r * cols + c] === -1
      const verdict = value === 0 ? 'It is water, so skip it.' : unvisited ? 'It is unvisited land, so it starts a new island.' : 'It was already visited, so skip it.'
      snap({ why: 'Each cell is checked once, and only unvisited land can start a new island.', phase: 'scan', cell: [r, c], activeLine: 4, message: `Check row ${r}, column ${c}. ${verdict}`, compare: { left: { label: 'Cell value', value }, right: { label: 'Land', value: 1 }, op: '=', verdict } })
      if (value === 1 && unvisited) {
        islandId = areas.length
        areas.push(0)
        snap({ why: 'An unvisited land cell is the first cell of a new island.', phase: 'start', cell: [r, c], activeLine: 5, message: `A new island ${islandId} starts at row ${r}, column ${c}, so the search begins there.` })
        const area = dfs(r, c)
        const before = maxArea
        maxArea = Math.max(maxArea, area)
        snap({ why: 'The whole island is counted, so compare its area with the largest area seen so far.', phase: 'record', cell: [r, c], activeLine: 6, compare: { left: { label: 'Island area', value: area }, right: { label: 'Largest so far', value: before }, op: area > before ? '>' : '<=', verdict: area > before ? 'Bigger, so it becomes the new largest.' : 'Not bigger, so the largest stays.' }, message: `Island ${islandId} is complete with area ${area}. The largest area so far is ${maxArea}.` })
      }
    }
  }
  snap({ why: 'All cells are scanned, so the largest island area is the answer.', phase: 'done', cell: null, activeLine: 7, message: `Every cell has been checked. The largest island has area ${maxArea}.` })
  return { input: grid, result: maxArea, frames }
}

export const code = [
  'FUNCTION maxAreaOfIsland(grid)',
  '  maxArea ← 0; visited ← empty set',
  '  FOR each row r and column c',
  '    IF grid[r][c] = 1 AND (r, c) is not visited THEN',
  '      area ← dfs(r, c)',
  '      maxArea ← max(maxArea, area)',
  '  RETURN maxArea',
  'FUNCTION dfs(r, c)  // returns the island area',
  '  IF out of bounds, or water, or visited THEN RETURN 0',
  '  mark (r, c) visited',
  '  RETURN 1 + dfs(r+1, c) + dfs(r-1, c) + dfs(r, c+1) + dfs(r, c-1)',
]

export const python = `def max_area_of_island(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    visited = set()
    def dfs(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols:
            return 0
        if (r, c) in visited or grid[r][c] == 0:
            return 0
        visited.add((r, c))
        return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1)
    max_area = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1 and (r, c) not in visited:
                max_area = max(max_area, dfs(r, c))
    return max_area`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 5, 3: 14, 4: 16, 5: 17, 6: 17, 7: 18, 8: 6, 9: 7, 10: 11, 11: 12 }
