// Count enemies per wall-bounded row segment and per column segment once, then test every empty cell.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set up one column counter per column and a best total of 0.' },
  { id: 'row-scan', label: 'Row segment', description: 'Entering a row segment (at the left edge or just past a wall), count the enemies up to the next wall.' },
  { id: 'col-scan', label: 'Column segment', description: 'Entering a column segment (at the top edge or just below a wall), count the enemies down to the next wall.' },
  { id: 'cell', label: 'Candidate', description: 'For an empty cell, the bomb hits its row segment plus its column segment.' },
  { id: 'done', label: 'Complete', description: 'Return the best total over all empty cells.' },
]

// Input: JSON array of rows; each cell is "0" (empty), "E" (enemy), or "W" (wall).
// Official constraint (unverified against local statement text): 1 <= rows, columns <= 500.
export function parseInput(text) {
  let grid
  try {
    grid = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of rows, such as [["0","E"],["W","0"]].')
  }
  if (!Array.isArray(grid) || grid.length === 0 || !Array.isArray(grid[0]) || grid[0].length === 0) {
    throw new Error('grid must be a non-empty array of non-empty rows.')
  }
  const width = grid[0].length
  for (const row of grid) {
    if (!Array.isArray(row) || row.length !== width) throw new Error('every row must have the same length.')
    for (const cell of row) {
      if (!['0', 'E', 'W'].includes(cell)) throw new Error('cells must be "0", "E" or "W".')
    }
  }
  if (grid.length > 500 || width > 500) throw new Error('The problem allows at most 500 rows and 500 columns.')
  return grid
}

// Cells from (r, c) in direction (dr, dc) up to, not including, a wall or the grid edge.
function segment(grid, r, c, dr, dc) {
  const cells = []
  let y = r
  let x = c
  while (y >= 0 && y < grid.length && x >= 0 && x < grid[0].length && grid[y][x] !== 'W') {
    cells.push([y, x])
    y += dr
    x += dc
  }
  return cells
}

const countEnemies = (grid, cells) => cells.filter(([y, x]) => grid[y][x] === 'E').length

export function buildTrace(grid) {
  const frames = []
  const m = grid.length
  const n = m ? grid[0].length : 0
  const colHits = Array(n).fill(0)
  let rowHits = 0
  let best = 0
  let bestCell = null
  let processed = 0
  const push = fields => frames.push({
    rowHits,
    colHits: [...colHits],
    best,
    bestCell,
    processed,
    segment: null,
    candidate: null,
    ...fields,
  })

  if (m === 0 || n === 0) {
    push({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it until every cell has been checked. The grid has no cells at all, so there is no bomb spot and the answer is 0.', message: 'Empty grid: no bomb cell exists, return 0.' })
    push({ phase: 'done', activeLine: 11, why: 'The function stops here because there is no cell to scan. The best total stays at 0.', message: 'Done. Best total 0.' })
    return { input: grid, result: 0, frames }
  }

  push({ phase: 'init', activeLine: 3, why: `We do this step and repeat it until every cell of the ${m}×${n} grid has been checked. Each column needs one counter, so there are ${n} counters, all set to 0, and the best total starts at 0.`, message: `${m}×${n} grid. Column counters start at 0.` })

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (c === 0 || grid[r][c - 1] === 'W') {
        const cells = segment(grid, r, c, 0, 1)
        rowHits = countEnemies(grid, cells)
        push({ phase: 'row-scan', activeLine: 7, segment: { kind: 'row', cells, count: rowHits }, cursor: [r, c],
          why: `Cell (${r},${c}) is at the left edge or just past a wall, so a new row segment starts here. Counting enemies up to the next wall gives ${rowHits}, which is reused for the empty cells in this segment.`,
          message: `Row segment from (${r},${c}) has ${rowHits} enemies before the wall.` })
      }
      if (r === 0 || grid[r - 1][c] === 'W') {
        const cells = segment(grid, r, c, 1, 0)
        colHits[c] = countEnemies(grid, cells)
        push({ phase: 'col-scan', activeLine: 9, segment: { kind: 'col', cells, count: colHits[c] }, cursor: [r, c],
          why: `Cell (${r},${c}) is at the top edge or just below a wall, so a new column segment starts here. Counting enemies down to the next wall gives ${colHits[c]}, stored for column ${c}.`,
          message: `Column segment from (${r},${c}) has ${colHits[c]} enemies before the wall.` })
      }
      processed += 1
      if (grid[r][c] === '0') {
        const total = rowHits + colHits[c]
        const prevBest = best
        const improves = total > best
        if (improves) {
          best = total
          bestCell = [r, c]
        }
        push({ phase: 'cell', activeLine: 10, cursor: [r, c], candidate: { r, c, total, improves },
          why: `Cell (${r},${c}) is empty, so a bomb here hits its row segment (${rowHits}) and its column segment (${colHits[c]}). That total is compared with the best found so far.`,
          compare: { left: { label: 'Row + column hits', value: total }, right: { label: 'Best so far', value: prevBest }, op: improves ? '>' : '<=', verdict: improves ? 'Larger, so this cell becomes the best.' : 'Not larger, so the best stays.' },
          message: `Bomb at (${r},${c}): ${rowHits} + ${colHits[c]} = ${total}${improves ? ', new best.' : '.'}` })
      }
    }
  }

  push({ phase: 'done', activeLine: 11, why: `The loop stops here because every row and column has been scanned and every empty cell has been tested. The best bomb total is ${best}.`, message: `Done. Best total ${best}${bestCell ? ` at (${bestCell[0]},${bestCell[1]})` : ' (no empty cell)'}.` })
  return { input: grid, result: best, frames }
}

export const code = [
  'FUNCTION maxKilledEnemies(grid)',
  '  IF grid is empty THEN RETURN 0',
  '  m, n ← dimensions; colHits ← n zeros; rowHits ← 0; best ← 0',
  '  FOR r ← 0 TO m − 1 DO',
  '    FOR c ← 0 TO n − 1 DO',
  '      IF c = 0 OR grid[r][c−1] = "W" THEN',
  '        rowHits ← count of "E" from (r,c) rightwards until a wall',
  '      IF r = 0 OR grid[r−1][c] = "W" THEN',
  '        colHits[c] ← count of "E" from (r,c) downwards until a wall',
  '      IF grid[r][c] = "0" AND rowHits + colHits[c] > best THEN best ← rowHits + colHits[c]',
  '  RETURN best',
]

export const python = `def max_killed_enemies(grid):
    if not grid or not grid[0]:
        return 0
    m, n = len(grid), len(grid[0])
    col_hits = [0] * n
    row_hits = 0
    best = 0
    for r in range(m):
        for c in range(n):
            if c == 0 or grid[r][c - 1] == 'W':
                row_hits = 0
                k = c
                while k < n and grid[r][k] != 'W':
                    row_hits += grid[r][k] == 'E'
                    k += 1
            if r == 0 or grid[r - 1][c] == 'W':
                col_hits[c] = 0
                k = r
                while k < m and grid[k][c] != 'W':
                    col_hits[c] += grid[k][c] == 'E'
                    k += 1
            if grid[r][c] == '0' and row_hits + col_hits[c] > best:
                best = row_hits + col_hits[c]
    return best`

export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 9, 6: 10, 7: 13, 8: 16, 9: 19, 10: 22, 11: 24 }
