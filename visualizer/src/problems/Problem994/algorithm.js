// Multi-source BFS: every rotten orange is a source. Each minute, the whole frontier spreads once.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set up the queue and count the fresh oranges.' },
  { id: 'scan_done', label: 'Frontier ready', description: 'Every rotten orange is queued as a starting point of the spread.' },
  { id: 'minute_start', label: 'Start minute', description: 'Process only the oranges that were rotten at the start of this minute.' },
  { id: 'pop', label: 'Dequeue', description: 'Take the next rotten orange from the frontier.' },
  { id: 'check_neighbor', label: 'Check neighbour', description: 'Look at one neighbour: outside the grid, empty, rotten, or fresh.' },
  { id: 'rot_neighbor', label: 'Rot neighbour', description: 'A fresh neighbour rots this minute and joins the next frontier.' },
  { id: 'minute_end', label: 'End minute', description: 'One minute has passed, so the counter increases.' },
  { id: 'done', label: 'Complete', description: 'If no fresh orange remains, return the minutes; otherwise return -1.' },
]

// Official constraints (checked against the local statement record): 1 <= m, n <= 10, the grid is
// rectangular, and each cell is 0 (empty), 1 (fresh) or 2 (rotten).
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON grid, an array of rows.')
  }
  if (!Array.isArray(value) || value.length < 1 || value.length > 10) throw new Error('The grid needs 1 to 10 rows.')
  const width = Array.isArray(value[0]) ? value[0].length : 0
  if (width < 1 || width > 10) throw new Error('Each row needs 1 to 10 cells.')
  value.forEach(row => {
    if (!Array.isArray(row) || row.length !== width) throw new Error('Every row must have the same length.')
    row.forEach(cell => {
      if (![0, 1, 2].includes(cell)) throw new Error('Each cell must be 0 (empty), 1 (fresh) or 2 (rotten).')
    })
  })
  return value.map(row => row.slice())
}

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]]
const cloneGrid = grid => grid.map(row => row.slice())

export function buildTrace(input) {
  const grid = cloneGrid(input)
  const rows = grid.length
  const cols = grid[0].length
  const queue = []
  const frames = []
  let fresh = 0
  let minutes = 0

  // Every frame copies the grid and queue, so earlier frames never show later changes.
  const snap = fields => frames.push({
    minutes,
    fresh,
    current: null,
    neighbor: null,
    inBounds: null,
    valid: null,
    layerSize: null,
    ...fields,
    grid: cloneGrid(grid),
    queue: queue.map(cell => [...cell]),
  })

  snap({ phase: 'init', activeLine: 3, message: 'Set up an empty queue and count the fresh oranges.' })

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c])
      else if (grid[r][c] === 1) fresh++
    }
  }
  snap({ phase: 'scan_done', activeLine: 7, message: `Scan complete: ${fresh} fresh, ${queue.length} rotten starting points.` })

  while (queue.length > 0 && fresh > 0) {
    const layerSize = queue.length
    snap({ phase: 'minute_start', activeLine: 9, layerSize,
      message: `Minute ${minutes + 1}: process the ${layerSize} oranges rotten at the start of this minute.` })

    for (let i = 0; i < layerSize; i++) {
      const [r, c] = queue.shift()
      snap({ phase: 'pop', activeLine: 11, current: [r, c], layerSize,
        message: `Dequeue the rotten orange at (${r}, ${c}).` })

      for (const [dr, dc] of DIRS) {
        const nr = r + dr
        const nc = c + dc
        const inBounds = nr >= 0 && nr < rows && nc >= 0 && nc < cols
        const valid = inBounds && grid[nr][nc] === 1
        const outcome = !inBounds ? 'outside the grid' : grid[nr][nc] === 1 ? 'fresh' : grid[nr][nc] === 2 ? 'already rotten' : 'empty'
        snap({ phase: 'check_neighbor', activeLine: 14, current: [r, c], neighbor: [nr, nc], inBounds, valid, layerSize,
          message: `Neighbour (${nr}, ${nc}) is ${outcome}.` })
        if (valid) {
          grid[nr][nc] = 2
          fresh--
          queue.push([nr, nc])
          snap({ phase: 'rot_neighbor', activeLine: 15, current: [r, c], neighbor: [nr, nc], inBounds, valid, layerSize,
            message: `The fresh orange at (${nr}, ${nc}) rots and joins the next frontier.` })
        }
      }
    }

    minutes++
    snap({ phase: 'minute_end', activeLine: 16, message: `Minute ${minutes} is over. ${fresh} fresh oranges remain.` })
  }

  const ok = fresh === 0
  const result = ok ? minutes : -1
  snap({ phase: 'done', activeLine: 17, message: ok ? `All oranges rotted after ${minutes} minute(s).` : 'Some fresh oranges cannot be reached. Return -1.' })
  return { input, result, frames }
}

export const code = [
  'FUNCTION orangesRotting(grid)',
  '  rows, cols ← dimensions of grid',
  '  queue ← empty; fresh ← 0',
  '  FOR EACH cell (r, c)',
  '    IF grid[r][c] = 2 THEN enqueue (r, c)',
  '    ELSE IF grid[r][c] = 1 THEN fresh ← fresh + 1',
  '  minutes ← 0',
  '  WHILE queue is not empty AND fresh > 0',
  '    size ← length(queue)',
  '    FOR i FROM 1 TO size',
  '      (r, c) ← dequeue front',
  '      FOR EACH direction (dr, dc)',
  '        (nr, nc) ← (r + dr, c + dc)',
  '        IF (nr, nc) in bounds AND grid[nr][nc] = 1 THEN',
  '          grid[nr][nc] ← 2; fresh ← fresh − 1; enqueue (nr, nc)',
  '    minutes ← minutes + 1',
  '  RETURN minutes IF fresh = 0 ELSE -1',
]

export const python = `from collections import deque

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1
    minutes = 0
    while queue and fresh > 0:
        for _ in range(len(queue)):
            r, c = queue.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1
    return minutes if fresh == 0 else -1`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 7, 5: 9, 6: 11, 7: 13, 8: 14, 9: 15, 10: 15, 11: 16, 12: 17, 13: 18, 14: 19, 15: 20, 16: 23, 17: 24 }
