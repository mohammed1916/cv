// Island perimeter: every land cell contributes 4 sides, and each side shared with a land neighbour is removed.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the grid size. Land is 1 and water is 0.' },
  { id: 'init', label: 'Initialize', description: 'No perimeter has been counted yet.' },
  { id: 'visit', label: 'Visit cell', description: 'Scan the cell at row r, column c.' },
  { id: 'land', label: 'Land check', description: 'Only land cells contribute to the perimeter.' },
  { id: 'add', label: 'Add four sides', description: 'A land cell starts with four open sides.' },
  { id: 'up', label: 'Shared above', description: 'If the cell above is land, the shared side is not perimeter.' },
  { id: 'left', label: 'Shared left', description: 'If the cell to the left is land, the shared side is not perimeter.' },
  { id: 'done', label: 'Complete', description: 'Return the total perimeter.' },
]

// Visual limit (not an official constraint): the step-by-step trace shows grids of up to 64 cells.
export const VISUAL_LIMIT_CELLS = 64

// Official constraints, verified in local-reference/leetcode/raw/island-perimeter.json:
// 1 <= rows, cols <= 100, each cell is 0 or 1, and there is exactly one island.
export function parseInput(text) {
  let grid
  try {
    grid = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the grid as JSON rows of 0 and 1, for example [[0,1],[1,1]].')
  }
  if (!Array.isArray(grid) || grid.length < 1 || grid.length > 100) throw new Error('The grid needs between 1 and 100 rows.')
  const cols = Array.isArray(grid[0]) ? grid[0].length : 0
  if (cols < 1 || cols > 100) throw new Error('Each row needs between 1 and 100 columns.')
  if (!grid.every(row => Array.isArray(row) && row.length === cols && row.every(cell => cell === 0 || cell === 1))) {
    throw new Error('Every row must have the same length, and each cell must be 0 or 1.')
  }
  if (countIslands(grid) !== 1) throw new Error('The official problem has exactly one island in the grid.')
  return grid
}

function countIslands(grid) {
  const seen = grid.map(row => row.map(() => false))
  let islands = 0
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] !== 1 || seen[r][c]) continue
      islands++
      const stack = [[r, c]]
      seen[r][c] = true
      while (stack.length) {
        const [y, x] = stack.pop()
        for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ny = y + dy
          const nx = x + dx
          if (ny >= 0 && nx >= 0 && ny < grid.length && nx < grid[0].length && grid[ny][nx] === 1 && !seen[ny][nx]) {
            seen[ny][nx] = true
            stack.push([ny, nx])
          }
        }
      }
    }
  }
  return islands
}

export function buildTrace(grid) {
  const rows = grid.length
  const cols = grid[0].length
  if (rows * cols > VISUAL_LIMIT_CELLS) {
    throw new Error(`Visual limit: the step-by-step trace shows grids of up to ${VISUAL_LIMIT_CELLS} cells. The Python solution has no such limit.`)
  }
  const frames = []
  let perimeter = 0
  const push = fields => frames.push({ r: null, c: null, perimeter, ...fields })

  push({ phase: 'start', activeLine: 2, why: `We do this step and repeat it for every cell until the whole grid has been scanned. This grid has ${rows} row(s) and ${cols} column(s).`, message: `Grid of ${rows} row(s) and ${cols} column(s).` })
  push({ phase: 'init', activeLine: 3, perimeter: 0, why: 'No land has been found yet, so the perimeter starts at 0.', message: 'Start the perimeter at 0.' })

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const land = grid[r][c] === 1
      push({ phase: 'visit', activeLine: 5, r, c, why: `Next cell is (${r}, ${c}), which holds ${grid[r][c]}. Only a 1 can add to the perimeter.`, compare: { left: { label: 'Cell value', value: grid[r][c] }, right: { label: 'Land', value: 1 }, op: land ? '=' : '!=', verdict: land ? 'Land, so its sides are checked.' : 'Water, so nothing is added.' }, message: land ? `Cell (${r}, ${c}) is land.` : `Cell (${r}, ${c}) is water: nothing to add.` })
      if (!land) continue

      push({ phase: 'land', activeLine: 6, r, c, why: `Cell (${r}, ${c}) is land, so it starts a count of sides. The four sides are checked against its neighbours next.`, message: `Land at (${r}, ${c}): check its neighbours.` })
      perimeter += 4
      push({ phase: 'add', activeLine: 7, r, c, why: 'A land cell starts with four open sides, so we add 4 before looking at neighbours.', message: `Add four sides: perimeter ${perimeter}.` })

      const upLand = r > 0 && grid[r - 1][c] === 1
      if (upLand) {
        perimeter -= 2
        push({ phase: 'up', activeLine: 9, r, c, why: `The cell above, (${r - 1}, ${c}), is land. The side between them is shared, so it is not perimeter. Both cells had counted it, so remove 2.`, compare: { left: { label: 'Row', value: r }, right: { label: 'First row', value: 0 }, op: '>', verdict: 'Not the top row, so the cell above is land.' }, message: `Land above shares a side: remove 2, perimeter ${perimeter}.` })
      } else {
        push({ phase: 'up', activeLine: 8, r, c, why: r > 0 ? `The cell above, (${r - 1}, ${c}), is water, so this side stays on the perimeter.` : `Row ${r} is the top edge, so the side above faces outside the grid and stays on the perimeter.`, compare: { left: { label: 'Row', value: r }, right: { label: 'First row', value: 0 }, op: r > 0 ? '>' : '=', verdict: r > 0 ? 'Not the top row, but the cell above is water.' : 'Top row, so there is no cell above.' }, message: r > 0 ? 'Water above: that side stays on the perimeter.' : 'Top edge of the grid: that side stays on the perimeter.' })
      }

      const leftLand = c > 0 && grid[r][c - 1] === 1
      if (leftLand) {
        perimeter -= 2
        push({ phase: 'left', activeLine: 11, r, c, why: `The cell to the left, (${r}, ${c - 1}), is land. The shared side is not perimeter, so remove 2 more.`, compare: { left: { label: 'Column', value: c }, right: { label: 'First column', value: 0 }, op: '>', verdict: 'Not the left column, so the left cell is land.' }, message: `Land to the left shares a side: remove 2, perimeter ${perimeter}.` })
      } else {
        push({ phase: 'left', activeLine: 10, r, c, why: c > 0 ? `The cell to the left, (${r}, ${c - 1}), is water, so this side stays on the perimeter.` : `Column ${c} is the left edge, so this side faces outside the grid and stays on the perimeter.`, compare: { left: { label: 'Column', value: c }, right: { label: 'First column', value: 0 }, op: c > 0 ? '>' : '=', verdict: c > 0 ? 'Not the left column, but the left cell is water.' : 'Left column, so there is no cell to the left.' }, message: c > 0 ? 'Water to the left: that side stays on the perimeter.' : 'Left edge of the grid: that side stays on the perimeter.' })
      }
    }
  }

  push({ phase: 'done', activeLine: 12, r: null, c: null, perimeter, why: `The loop stops here because every row and column has been scanned. The island perimeter is ${perimeter}.`, message: `Return ${perimeter}: the island perimeter.` })
  return { input: grid, result: perimeter, frames }
}

export const code = [
  'FUNCTION islandPerimeter(grid)',
  '  rows ← number of rows; cols ← number of columns',
  '  perimeter ← 0',
  '  FOR EACH row r FROM 0 TO rows − 1',
  '    FOR EACH column c FROM 0 TO cols − 1',
  '      IF grid[r][c] is land THEN',
  '        perimeter ← perimeter + 4',
  '        IF r > 0 AND grid[r−1][c] is land THEN',
  '          perimeter ← perimeter − 2',
  '        IF c > 0 AND grid[r][c−1] is land THEN',
  '          perimeter ← perimeter − 2',
  '  RETURN perimeter',
]

export const python = `def island_perimeter(grid):
    rows, cols = len(grid), len(grid[0])
    perimeter = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                perimeter += 4
                if r > 0 and grid[r - 1][c] == 1:
                    perimeter -= 2
                if c > 0 and grid[r][c - 1] == 1:
                    perimeter -= 2
    return perimeter`

// Pseudocode line -> Python line. The two versions have the same statement order.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12 }
