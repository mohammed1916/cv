// Flood fill by BFS: each unvisited land cell starts one new island; BFS marks its whole island.
// Official constraints (local-reference raw statement): 1 <= rows, cols <= 300, cells are '0' or '1'.
// Visual limit (not an official rule): the trace stores a full snapshot per frame, so the workspace
// draws grids up to VISUAL_CELL_LIMIT cells. Larger valid grids are rejected by buildTrace with that reason.

export const VISUAL_CELL_LIMIT = 400

export const phases = [
  { id: 'init', label: 'Start', description: 'Create the empty visited set and set the island count to 0.' },
  { id: 'scan', label: 'Scan cell', description: 'Check the next cell: it starts an island only if it is unvisited land.' },
  { id: 'start', label: 'Start island', description: 'A new island begins here: mark this land visited and queue it.' },
  { id: 'pop', label: 'Dequeue', description: 'Take the next cell from the queue and look at its four neighbours.' },
  { id: 'neighbour', label: 'Check neighbour', description: 'Is this neighbour inside the grid, land, and not yet visited?' },
  { id: 'add', label: 'Add neighbour', description: 'It belongs to the same island: mark it visited and queue it.' },
  { id: 'count', label: 'Count island', description: 'The queue is empty, so the whole island is marked: count it.' },
  { id: 'done', label: 'Complete', description: 'Every cell was scanned: return the island count.' },
]

export function parseInput(text) {
  const rows = String(text ?? '').split('\n').map(line => line.trim()).filter(line => line.length > 0)
  if (rows.length === 0) throw new Error('Enter one grid row per line, using 0 for water and 1 for land.')
  if (rows.length > 300) throw new Error('The grid may have at most 300 rows.')
  const cols = rows[0].length
  if (cols < 1 || cols > 300) throw new Error('Each row may have between 1 and 300 cells.')
  rows.forEach((row, index) => {
    if (row.length !== cols) throw new Error(`Row ${index + 1} has ${row.length} cells, but row 1 has ${cols}.`)
    if (!/^[01]+$/.test(row)) throw new Error(`Row ${index + 1} may contain only 0 (water) and 1 (land).`)
  })
  return rows
}

export function buildTrace(grid) {
  const rows = grid.length
  const cols = grid[0].length
  if (rows * cols > VISUAL_CELL_LIMIT) {
    throw new Error(`Visual limit: the trace draws grids up to ${VISUAL_CELL_LIMIT} cells (this grid has ${rows * cols}).`)
  }
  const isLand = (r, c) => grid[r][c] === '1'
  const visited = new Set()
  const labels = new Array(rows * cols).fill(-1)
  const frames = []
  let count = 0
  let scan = null
  let cur = null
  let nb = null
  let queue = []
  const snap = (fields) => frames.push({ rows, cols, labels: labels.slice(), scan, cur, nb, queue: queue.map(cell => [...cell]), count, ...fields })
  const key = (r, c) => r * cols + c

  snap({ phase: 'init', activeLine: 3, message: `Start: no visited cells and an island count of 0.` })

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      scan = [r, c]; cur = null; nb = null; queue = []
      snap({ phase: 'scan', activeLine: 5, message: `Check (${r}, ${c}): '${grid[r][c]}' ${isLand(r, c) && !visited.has(key(r, c)) ? 'is unvisited land, so a new island starts.' : 'does not start a new island.'}` })
      if (!isLand(r, c) || visited.has(key(r, c))) continue

      const islandId = count
      visited.add(key(r, c))
      labels[key(r, c)] = islandId
      queue = [[r, c]]
      snap({ phase: 'start', activeLine: 6, message: `New island ${islandId + 1} starts at (${r}, ${c}): mark it visited and queue it.` })

      while (queue.length > 0) {
        const [x, y] = queue.shift()
        cur = [x, y]; nb = null
        snap({ phase: 'pop', activeLine: 8, message: `Dequeue (${x}, ${y}) and look at its neighbours.` })
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx
          const ny = y + dy
          nb = [nx, ny]
          const inside = nx >= 0 && nx < rows && ny >= 0 && ny < cols
          const fresh = inside && isLand(nx, ny) && !visited.has(key(nx, ny))
          snap({ phase: 'neighbour', activeLine: 9, message: `Check neighbour (${nx}, ${ny}): ${!inside ? 'outside the grid.' : fresh ? 'unvisited land.' : 'water or already visited.'}` })
          if (fresh) {
            visited.add(key(nx, ny))
            labels[key(nx, ny)] = islandId
            queue.push([nx, ny])
            snap({ phase: 'add', activeLine: 10, message: `(${nx}, ${ny}) joins island ${islandId + 1}: mark visited and queue it.` })
          }
        }
        nb = null
      }
      queue = []; cur = null; scan = [r, c]
      count++
      snap({ phase: 'count', activeLine: 11, message: `The queue is empty: island ${islandId + 1} is complete. Count = ${count}.` })
    }
  }

  scan = null
  snap({ phase: 'done', activeLine: 12, message: `Scan complete: ${count} island${count === 1 ? '' : 's'}.` })
  return { input: grid, result: count, frames }
}

export const code = [
  'FUNCTION numIslands(grid)',
  '  IF grid is empty THEN RETURN 0',
  '  visited ← empty set; count ← 0',
  '  FOR EACH cell (r, c) IN grid',
  '    IF grid[r][c] = "1" AND (r, c) not in visited THEN',
  '      mark (r, c) visited; queue ← [(r, c)]',
  '      WHILE queue is not empty',
  '        (x, y) ← dequeue(queue)',
  '        FOR EACH neighbour (nx, ny) of (x, y)',
  '          IF in bounds AND grid[nx][ny] = "1" AND not visited THEN mark visited; enqueue',
  '      count ← count + 1',
  '  RETURN count',
]

export const python = `from collections import deque
def num_islands(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    visited = set()
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1' and (r, c) not in visited:
                visited.add((r, c))
                queue = deque([(r, c)])
                while queue:
                    x, y = queue.popleft()
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nx, ny = x + dx, y + dy
                        if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == '1' and (nx, ny) not in visited:
                            visited.add((nx, ny))
                            queue.append((nx, ny))
                count += 1
    return count`

// Pseudocode line -> Python line (python line 1 is the deque import).
export const pythonLineMap = { 1: 2, 2: 3, 3: 6, 4: 8, 5: 10, 6: 11, 7: 13, 8: 14, 9: 15, 10: 18, 11: 20, 12: 21 }
