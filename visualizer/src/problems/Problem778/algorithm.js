// Binary search on the time t. For each candidate t, a BFS from the top-left cell checks
// whether the bottom-right cell can be reached through cells whose height is at most t.
export const phases = [
  { id: 'init', label: 'Start', description: 'The answer lies between 0 and n*n - 1, because every height is distinct and in that range.' },
  { id: 'search', label: 'Search range', description: 'While lo < hi, the answer is still unknown.' },
  { id: 'mid', label: 'Pick t', description: 'Test the midpoint time t.' },
  { id: 'start_check', label: 'Start blocked', description: 'The start cell is higher than t, so no route can begin.' },
  { id: 'start_ok', label: 'Start open', description: 'The start cell is passable, so the BFS begins there.' },
  { id: 'pop', label: 'Dequeue', description: 'Take the oldest cell from the BFS queue.' },
  { id: 'found', label: 'Target reached', description: 'The bottom-right cell is reachable at this t.' },
  { id: 'neighbour', label: 'Check neighbour', description: 'Look at one in-bounds neighbour: visited, too high, or passable.' },
  { id: 'enqueue', label: 'Enqueue', description: 'Mark the passable neighbour visited and add it to the queue.' },
  { id: 'blocked', label: 'No route', description: 'The queue is empty without reaching the target, so t is too small.' },
  { id: 'narrow_hi', label: 'Keep lower half', description: 'A route exists at t, so the answer is at most t.' },
  { id: 'narrow_lo', label: 'Keep upper half', description: 'No route exists at t, so the answer is greater than t.' },
  { id: 'done', label: 'Complete', description: 'lo = hi is the least time that connects the corners.' },
]

// Official constraints (checked against the local statement record): n = grid.length = grid[i].length,
// 1 <= n <= 50, and the heights are the distinct values 0 .. n*n - 1.
// Visual limit: each BFS step stores a snapshot, so the trace covers grids up to 12 by 12.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a square JSON grid of integers.')
  }
  if (!Array.isArray(value) || value.length < 1) throw new Error('Enter a square JSON grid of integers.')
  const n = value.length
  if (n > 50) throw new Error('The problem allows grids up to 50 by 50.')
  if (!value.every(row => Array.isArray(row) && row.length === n && row.every(item => Number.isInteger(item)))) {
    throw new Error('Enter a square JSON grid of integers.')
  }
  if (n > 12) throw new Error('Visual limit: the step trace covers grids up to 12 by 12.')
  const heights = value.flat().sort((a, b) => a - b)
  if (heights.some((height, index) => height !== index)) {
    throw new Error(`Heights must be the distinct values 0 to ${n * n - 1}.`)
  }
  return value.map(row => row.slice())
}

const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]]

export function buildTrace(grid) {
  const n = grid.length
  const maxValue = n * n - 1
  let lo = 0
  let hi = maxValue
  let mid = null
  let verdict = null
  let visited = []
  let queue = []
  let current = null
  let candidate = null
  const frames = []

  const snap = (phase, activeLine, message) => frames.push({
    phase, activeLine, message, lo, hi, mid, verdict, current, candidate,
    visited: visited.map(cell => [...cell]),
    queue: queue.map(cell => [...cell]),
  })

  // Returns true when the bottom-right cell is reachable with heights at most t.
  function canReach(t) {
    visited = []
    queue = []
    current = null
    candidate = null
    if (grid[0][0] > t) {
      snap('start_check', 10, `Start (0, 0) has height ${grid[0][0]} > ${t}, so no route can begin.`)
      return false
    }
    visited = [[0, 0]]
    queue = [[0, 0]]
    snap('start_ok', 11, `Start (0, 0) has height ${grid[0][0]} <= ${t}. Mark it visited and enqueue it.`)
    while (queue.length > 0) {
      const [r, c] = queue.shift()
      current = [r, c]
      snap('pop', 13, `Dequeue (${r}, ${c}).`)
      if (r === n - 1 && c === n - 1) {
        snap('found', 14, `Bottom-right (${r}, ${c}) reached at t = ${t}.`)
        return true
      }
      for (const [dr, dc] of DIRS) {
        const nr = r + dr
        const nc = c + dc
        if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue
        candidate = [nr, nc]
        const seen = visited.some(([a, b]) => a === nr && b === nc)
        const passable = grid[nr][nc] <= t
        const outcome = seen ? 'already visited' : passable ? 'passable' : `too high for t = ${t}`
        snap('neighbour', 16, `Neighbour (${nr}, ${nc}) has height ${grid[nr][nc]}: ${outcome}.`)
        if (!seen && passable) {
          visited.push([nr, nc])
          queue.push([nr, nc])
          snap('enqueue', 17, `Mark (${nr}, ${nc}) visited and enqueue it.`)
        }
      }
      candidate = null
    }
    current = null
    candidate = null
    snap('blocked', 18, `The queue is empty without reaching (${n - 1}, ${n - 1}) at t = ${t}.`)
    return false
  }

  snap('init', 3, `Grid ${n}×${n}. Search t in [0, ${maxValue}] for the least time that connects the corners.`)
  while (lo < hi) {
    visited = []
    queue = []
    current = null
    candidate = null
    verdict = null
    mid = null
    snap('search', 4, `Search range [${lo}, ${hi}].`)
    mid = Math.floor((lo + hi) / 2)
    snap('mid', 5, `Test t = ${mid}.`)
    verdict = canReach(mid)
    if (verdict) {
      hi = mid
      snap('narrow_hi', 6, `Reachable at t = ${mid}, so keep the lower half: hi = ${mid}.`)
    } else {
      lo = mid + 1
      snap('narrow_lo', 7, `Not reachable at t = ${mid}, so lo = ${mid + 1}.`)
    }
  }

  visited = []
  queue = []
  current = null
  candidate = null
  verdict = null
  mid = null
  snap('done', 8, `Least time t = ${lo}.`)
  return { input: grid, result: lo, frames }
}

export const code = [
  'FUNCTION swimInWater(grid)',
  '  n ← length(grid)',
  '  lo ← 0; hi ← n × n − 1',
  '  WHILE lo < hi',
  '    mid ← (lo + hi) // 2',
  '    IF canReach(mid) THEN hi ← mid',
  '    ELSE lo ← mid + 1',
  '  RETURN lo',
  'FUNCTION canReach(t)',
  '  IF grid[0][0] > t THEN RETURN false',
  '  visited ← {(0, 0)}; queue ← [(0, 0)]',
  '  WHILE queue is not empty',
  '    (r, c) ← dequeue front',
  '    IF (r, c) is the bottom-right cell THEN RETURN true',
  '    FOR EACH in-bounds neighbour (nr, nc) of (r, c)',
  '      IF (nr, nc) not visited AND grid[nr][nc] <= t THEN',
  '        mark (nr, nc) visited; enqueue it',
  '  RETURN false',
]

export const python = `from collections import deque

def swim_in_water(grid):
    n = len(grid)
    lo, hi = 0, n * n - 1
    def can_reach(t):
        if grid[0][0] > t:
            return False
        visited = {(0, 0)}
        queue = deque([(0, 0)])
        while queue:
            r, c = queue.popleft()
            if r == n - 1 and c == n - 1:
                return True
            for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in visited and grid[nr][nc] <= t:
                    visited.add((nr, nc))
                    queue.append((nr, nc))
        return False
    while lo < hi:
        mid = (lo + hi) // 2
        if can_reach(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 21, 5: 22, 6: 23, 7: 26, 8: 27, 9: 6, 10: 7, 11: 9, 12: 11, 13: 12, 14: 13, 15: 15, 16: 17, 17: 18, 18: 20 }
