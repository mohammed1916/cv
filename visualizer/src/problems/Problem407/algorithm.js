// Trapping Rain Water II: flood inward from the border with a min-heap. The lowest border
// cell is the first place water can escape, so the lowest frontier cell is always expanded next.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create the visited grid and an empty min-heap of frontier cells.' },
  { id: 'seed', label: 'Seed border', description: 'Border cells cannot hold water, so each enters the heap at its own height.' },
  { id: 'pop', label: 'Pop lowest', description: 'Take the lowest frontier cell: water around it can only rise to this level.' },
  { id: 'fill', label: 'Fill neighbour', description: 'A lower unvisited neighbour holds water up to the frontier level.' },
  { id: 'spill', label: 'Spill over', description: 'A higher unvisited neighbour holds no water, and its own height becomes the frontier.' },
  { id: 'skip', label: 'Skip visited', description: 'This neighbour has already been placed in the heap.' },
  { id: 'done', label: 'Complete', description: 'Every cell is visited; the total is the water held in all cells.' },
]

// Official constraints: 1 <= m, n <= 200 and 0 <= heightMap[i][j] <= 2 * 10^4
// (verified against local-reference/leetcode/raw).
export function parseInput(text) {
  let grid
  try { grid = JSON.parse(String(text ?? '')) } catch { throw new Error('The height map must be a JSON array of rows.') }
  if (!Array.isArray(grid) || grid.length === 0 || !grid.every(Array.isArray)) throw new Error('The height map must be a non-empty array of rows.')
  const n = grid[0].length
  if (n === 0 || !grid.every(row => row.length === n)) throw new Error('Every row must have the same non-zero length.')
  if (grid.length > 200 || n > 200) throw new Error('The map may be at most 200 by 200.')
  for (const row of grid) {
    for (const value of row) {
      if (!Number.isInteger(value) || value < 0 || value > 20000) throw new Error('Each height must be an integer from 0 to 20000.')
    }
  }
  return grid.map(row => [...row])
}

// Minimal binary min-heap of {level, r, c} records; keyed on level only.
class MinHeap {
  constructor() { this.items = [] }
  get size() { return this.items.length }
  push(item) {
    this.items.push(item)
    let i = this.items.length - 1
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (this.items[parent].level <= this.items[i].level) break
      ;[this.items[parent], this.items[i]] = [this.items[i], this.items[parent]]
      i = parent
    }
  }
  pop() {
    const top = this.items[0]
    const last = this.items.pop()
    if (this.items.length > 0) {
      this.items[0] = last
      let i = 0
      for (;;) {
        const left = 2 * i + 1
        const right = left + 1
        let smallest = i
        if (left < this.items.length && this.items[left].level < this.items[smallest].level) smallest = left
        if (right < this.items.length && this.items[right].level < this.items[smallest].level) smallest = right
        if (smallest === i) break
        ;[this.items[smallest], this.items[i]] = [this.items[i], this.items[smallest]]
        i = smallest
      }
    }
    return top
  }
  snapshot() { return this.items.map(item => ({ ...item })).sort((a, b) => a.level - b.level || a.r - b.r || a.c - b.c) }
}

const DIRECTIONS = [[1, 0], [-1, 0], [0, 1], [0, -1]]

export function buildTrace(grid) {
  const m = grid.length
  const n = grid[0].length
  const visited = Array.from({ length: m }, () => Array(n).fill(false))
  const surface = Array.from({ length: m }, () => Array(n).fill(null))
  const heap = new MinHeap()
  const frames = []
  let water = 0
  const snap = fields => frames.push({
    ...fields,
    water,
    visited: visited.map(row => [...row]),
    surface: surface.map(row => [...row]),
    heap: heap.snapshot(),
  })

  snap({ phase: 'init', current: null, neighbour: null, activeLine: 3,
    why: 'We do this step and repeat it until the frontier heap is empty: pop the lowest frontier cell and look at its unvisited neighbours. Water can only sit in a cell that is lower than the wall around it, so we start from the border, which cannot hold water. Here the heap and visited set are empty.',
    message: `Map ${m} by ${n}. Start with an empty heap and no visited cells.` })

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (r !== 0 && r !== m - 1 && c !== 0 && c !== n - 1) continue
      visited[r][c] = true
      surface[r][c] = grid[r][c]
      heap.push({ level: grid[r][c], r, c })
      snap({ phase: 'seed', current: { r, c }, neighbour: null, activeLine: 4,
        why: `Cell (${r}, ${c}) is on the border, so water can drain out past it. It is marked visited and pushed at its own height ${grid[r][c]}, which is the level water would reach there.`,
        message: `Border cell (${r}, ${c}) at height ${grid[r][c]} enters the heap.` })
    }
  }

  while (heap.size > 0) {
    const { level, r, c } = heap.pop()
    snap({ phase: 'pop', current: { r, c, level }, neighbour: null, activeLine: 7,
      why: `Cell (${r}, ${c}) has the lowest level ${level} in the heap. Water inside the walls can rise no higher than this lowest wall, so this cell is expanded next.`,
      message: `Pop the lowest frontier cell (${r}, ${c}) with level ${level}.` })
    for (const [dr, dc] of DIRECTIONS) {
      const nr = r + dr
      const nc = c + dc
      if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue
      if (visited[nr][nc]) {
        snap({ phase: 'skip', current: { r, c, level }, neighbour: { r: nr, c: nc }, activeLine: 8,
          why: `Neighbour (${nr}, ${nc}) has already been pushed into the heap, so it is not added again. The check stops here for this direction.`,
          message: `Neighbour (${nr}, ${nc}) is already visited.` })
        continue
      }
      visited[nr][nc] = true
      const height = grid[nr][nc]
      if (height < level) {
        water += level - height
        surface[nr][nc] = level
        heap.push({ level, r: nr, c: nc })
        snap({ phase: 'fill', current: { r, c, level }, neighbour: { r: nr, c: nc }, activeLine: 10,
          why: `Neighbour height ${height} is below the frontier level ${level}, so water is trapped there up to ${level}. It holds ${level - height}, and the cell is pushed at level ${level}.`,
          compare: { left: { label: 'Neighbour height', value: height }, right: { label: 'Frontier level', value: level }, op: '<', verdict: 'Lower, so it holds water.' },
          message: `Cell (${nr}, ${nc}) at ${height} holds water up to ${level}: +${level - height}, total ${water}.` })
      } else {
        surface[nr][nc] = height
        heap.push({ level: height, r: nr, c: nc })
        snap({ phase: 'spill', current: { r, c, level }, neighbour: { r: nr, c: nc }, activeLine: 11,
          why: `Neighbour height ${height} is not below the frontier level ${level}, so water cannot stay there. The cell becomes a new wall at its own height ${height}, and it is pushed at that level.`,
          compare: { left: { label: 'Neighbour height', value: height }, right: { label: 'Frontier level', value: level }, op: '>=', verdict: 'Not lower, so it holds nothing.' },
          message: `Cell (${nr}, ${nc}) at ${height} is not lower than ${level}: it holds nothing and joins the heap at ${height}.` })
      }
    }
  }

  snap({ phase: 'done', current: null, neighbour: null, activeLine: 12,
    why: `The loop stops here because the heap is empty and every cell has been visited. The water held across all cells totals ${water}.`, message: `Done. Total trapped water ${water}.` })
  return { input: grid, result: water, frames }
}

export const code = [
  'FUNCTION trapWater(heightMap)',
  '  m ← rows, n ← columns',
  '  visited ← grid of false; heap ← empty min-heap',
  '  FOR EACH border cell (r, c): mark visited, PUSH (height, r, c)',
  '  water ← 0',
  '  WHILE heap is not empty',
  '    (level, r, c) ← POP lowest',
  '    FOR EACH inside neighbour (nr, nc) not yet visited',
  '      mark visited',
  '      water ← water + max(0, level − height[nr][nc])',
  '      PUSH (max(level, height[nr][nc]), nr, nc)',
  '  RETURN water',
]

export const python = `def trap_rain_water(height_map):
    import heapq
    m, n = len(height_map), len(height_map[0])
    visited = [[False] * n for _ in range(m)]
    heap = []
    for r in range(m):
        for c in range(n):
            if r in (0, m - 1) or c in (0, n - 1):
                visited[r][c] = True
                heapq.heappush(heap, (height_map[r][c], r, c))
    water = 0
    while heap:
        level, r, c = heapq.heappop(heap)
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and not visited[nr][nc]:
                visited[nr][nc] = True
                water += max(0, level - height_map[nr][nc])
                heapq.heappush(heap, (max(level, height_map[nr][nc]), nr, nc))
    return water`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 3, 3: 4, 4: 6, 5: 11, 6: 12, 7: 13, 8: 16, 9: 17, 10: 18, 11: 19, 12: 20 }
