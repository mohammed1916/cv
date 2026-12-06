// BFS from every building through empty land; keep the empty cell reached by every building with the smallest total.
// Official constraints: grid is m x n with cells 0 (empty), 1 (building), 2 (obstacle), and walks use empty land only.
// Verification status: the local raw statement for this problem is missing, so the size bound (up to 50 x 50)
// and the "at least one building" rule are UNVERIFIED and are enforced only as a visual safeguard.

export const phases = [
  { id: 'init', label: 'Find buildings', description: 'Create zero distance and reach grids and list the buildings.' },
  { id: 'start', label: 'BFS from a building', description: 'Start a breadth-first walk from one building over empty land.' },
  { id: 'reach', label: 'Add distance', description: 'An empty cell is reached for the first time: add its distance and count this building.' },
  { id: 'best', label: 'Choose cell', description: 'Among cells reached by every building, keep the smallest total.' },
  { id: 'done', label: 'Complete', description: 'Return the best total, or -1 if no cell reaches every building.' },
]

export function parseInput(text) {
  let data
  try { data = JSON.parse(String(text ?? '')) } catch { throw new Error('Use { "grid": [[0, 1, 2], ...] } with 0 empty, 1 building, 2 obstacle.') }
  const grid = data?.grid
  if (!Array.isArray(grid) || grid.length === 0 || !grid.every(row => Array.isArray(row) && row.length === grid[0].length && row.every(v => v === 0 || v === 1 || v === 2))) {
    throw new Error('Use a rectangular grid of 0 empty, 1 building, and 2 obstacle.')
  }
  if (grid.length > 50 || grid[0].length > 50) throw new Error('Visual limit: keep the grid at most 50 by 50 so the distance grid stays readable.')
  if (!grid.some(row => row.includes(1))) throw new Error('Place at least one building.')
  return { grid: grid.map(row => [...row]) }
}

export function buildTrace({ grid }) {
  const m = grid.length
  const n = grid[0].length
  const total = Array.from({ length: m }, () => Array(n).fill(0))
  const reach = Array.from({ length: m }, () => Array(n).fill(0))
  const buildings = []
  grid.forEach((row, r) => row.forEach((v, c) => { if (v === 1) buildings.push([r, c]) }))
  const frames = []
  const push = fields => frames.push({ ...fields, grid, total: total.map(row => [...row]), reach: reach.map(row => [...row]), building: fields.building ?? null, cell: fields.cell ?? null, best: fields.best ?? null, bestCell: fields.bestCell ?? null })

  push({ phase: 'init', activeLine: 2, why: `We do this step and repeat it for each building until every building has walked the grid. There are ${buildings.length} building(s), and each one adds its distances to the empty cells it can reach.`, compare: null, message: `There are ${buildings.length} building(s). Each one will run its own BFS.` })

  for (const [br, bc] of buildings) {
    const queue = [[br, bc, 0]]
    const seen = new Set([`${br},${bc}`])
    push({ phase: 'start', activeLine: 4, building: [br, bc], why: `Building (${br}, ${bc}) starts its own walk at distance 0. Every empty cell it reaches gets a distance measured from this building only.`, compare: null, message: `Start BFS from building (${br}, ${bc}).` })
    for (let head = 0; head < queue.length; head += 1) {
      const [r, c, d] = queue[head]
      for (const [nr, nc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
        if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] !== 0 || seen.has(`${nr},${nc}`)) continue
        seen.add(`${nr},${nc}`)
        queue.push([nr, nc, d + 1])
        total[nr][nc] += d + 1
        reach[nr][nc] += 1
        push({ phase: 'reach', activeLine: 8, building: [br, bc], cell: [nr, nc], distance: d + 1, why: `The empty cell (${nr}, ${nc}) is reached for the first time from building (${br}, ${bc}) after ${d + 1} step(s). Its total gains ${d + 1}, and one more building now reaches it.`, compare: null, message: `Reach empty cell (${nr}, ${nc}) in ${d + 1} step(s); its total is now ${total[nr][nc]}.` })
      }
    }
  }

  let best = null
  let bestCell = null
  for (let r = 0; r < m; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (grid[r][c] === 0 && reach[r][c] === buildings.length && (best === null || total[r][c] < best)) {
        best = total[r][c]
        bestCell = [r, c]
      }
    }
  }
  const bestCompare = bestCell
    ? { left: { label: 'Buildings reaching it', value: reach[bestCell[0]][bestCell[1]] }, right: { label: 'Total buildings', value: buildings.length }, op: '=', verdict: 'Every building reaches this cell, so it is a candidate. The smallest total wins.' }
    : null
  push({ phase: 'best', activeLine: 9, cell: bestCell, best, bestCell, why: bestCell ? `Only cells reached by every building qualify. (${bestCell.join(', ')}) qualifies with total ${best}, and no other qualifying cell has a smaller total.` : 'No empty cell is reached by all buildings, so there is no valid meeting cell.', compare: bestCompare, message: bestCell ? `Best meeting cell (${bestCell.join(', ')}) has total ${best}.` : 'No empty cell is reached by every building.' })
  const result = best === null ? -1 : best
  push({ phase: 'done', activeLine: 10, best: result, bestCell, why: `The loop stops here because every building has finished its walk and every cell has been checked. The result is ${result}.`, compare: null, message: `Result: ${result}.` })
  return { input: { grid }, result, frames }
}

export const code = [
  'FUNCTION shortestDistance(grid)',
  '  buildings ← cells with value 1; total ← zero grid; reached ← zero grid',
  '  FOR EACH building b IN buildings',
  '    queue ← [(b, 0)]; seen ← {b}',
  '    WHILE queue is not empty',
  '      (cell, d) ← pop front of queue',
  '      FOR EACH neighbour n of cell that is empty and unseen',
  '        mark n seen; push (n, d + 1); total[n] += d + 1; reached[n] += 1',
  '  best ← min total[c] over empty c with reached[c] = count(buildings)',
  '  RETURN best, or -1 if no such cell exists',
]

export const python = `from collections import deque

def shortest_distance(grid):
    m, n = len(grid), len(grid[0])
    buildings = [(r, c) for r in range(m) for c in range(n) if grid[r][c] == 1]
    total = [[0] * n for _ in range(m)]
    reached = [[0] * n for _ in range(m)]
    for br, bc in buildings:
        queue = deque([(br, bc, 0)])
        seen = {(br, bc)}
        while queue:
            r, c, d = queue.popleft()
            for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 0 and (nr, nc) not in seen:
                    seen.add((nr, nc))
                    queue.append((nr, nc, d + 1))
                    total[nr][nc] += d + 1
                    reached[nr][nc] += 1
    best = -1
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 0 and reached[r][c] == len(buildings):
                if best == -1 or total[r][c] < best:
                    best = total[r][c]
    return best`

// Pseudocode line -> the Python line that carries the same operation.
export const pythonLineMap = { 1: 3, 2: 5, 3: 8, 4: 9, 5: 11, 6: 12, 7: 13, 8: 17, 9: 19, 10: 25 }
