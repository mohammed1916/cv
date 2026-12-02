import { dequeLabels } from '../../components/shared/distanceMatrixModel.js'

// Directions in arrow order: 1 right, 2 left, 3 down, 4 up.
const DIRS = [[0, 1], [0, -1], [1, 0], [-1, 0]]

export function parseInput(text) {
  const grid = JSON.parse(text)
  const err = 'Enter a grid as a JSON array of rows: 1 to 6 rows of equal length (1 to 6 columns), every cell 1 (right), 2 (left), 3 (down) or 4 (up).'
  if (!Array.isArray(grid) || grid.length < 1 || grid.length > 6) throw new Error(err)
  const width = Array.isArray(grid[0]) ? grid[0].length : 0
  if (width < 1 || width > 6) throw new Error(err)
  if (!grid.every(row => Array.isArray(row) && row.length === width && row.every(v => Number.isInteger(v) && v >= 1 && v <= 4))) throw new Error(err)
  return grid
}

export function buildTrace(grid) {
  const m = grid.length
  const n = grid[0].length
  const dist = Array.from({ length: m }, () => Array(n).fill(Infinity))
  dist[0][0] = 0
  const deque = [[0, 0]]
  const snapshot = () => dist.map(row => [...row])
  const frames = [{ phase: 'start', pythonLine: 7, activeLine: L('set dist'), cell: [0, 0], matrix: snapshot(), queue: dequeLabels(deque, dist), highlighted: [], why: 'The search needs a known starting distance before any neighbour can be compared, and the top-left cell is the only cell reached so far.', compare: null, message: 'Start at the top-left cell with cost 0. Following its arrow costs 0; any other direction costs 1 (the arrow is changed).' }]
  while (deque.length) {
    const [r, c] = deque.shift()
    frames.push({ phase: 'pop', pythonLine: 10, activeLine: L('remove the front cell'), cell: [r, c], matrix: snapshot(), queue: dequeLabels(deque, dist), highlighted: [], why: 'The deque is kept ordered by distance, so the front cell has the smallest tentative cost and can be settled now.', compare: null, message: `Take (${r}, ${c}) from the front; its settled cost is ${dist[r][c]}.` })
    DIRS.forEach(([dr, dc], d) => {
      const nr = r + dr
      const nc = c + dc
      if (nr < 0 || nc < 0 || nr >= m || nc >= n) return
      const cost = grid[r][c] === d + 1 ? 0 : 1
      const candidate = dist[r][c] + cost
      const known = dist[nr][nc]
      if (candidate < known) {
        dist[nr][nc] = candidate
        if (cost === 0) deque.unshift([nr, nc]); else deque.push([nr, nc])
        frames.push({ phase: 'relax', pythonLine: cost === 0 ? 19 : 21, activeLine: L(cost === 0 ? 'if cost is 0 then' : 'otherwise put'), cell: [nr, nc], matrix: snapshot(), queue: dequeLabels(deque, dist), highlighted: [], why: cost === 0 ? 'The arrow at this cell points at the neighbour, so entering it is free and it goes to the front of the deque.' : 'The arrow at this cell does not point at the neighbour, so changing it costs 1 and the neighbour waits at the back.', compare: { left: { label: 'New distance', value: candidate }, right: { label: 'Known distance', value: known }, op: '<', verdict: 'Shorter than the known distance, so the neighbour is improved.' }, message: `From (${r}, ${c}) to (${nr}, ${nc}) costs ${cost}: new distance ${dist[nr][nc]}, added to the ${cost === 0 ? 'front' : 'back'}.` })
      }
    })
  }
  const result = dist[m - 1][n - 1]
  frames.push({ phase: 'done', pythonLine: 22, activeLine: L('return dist'), cell: [m - 1, n - 1], matrix: snapshot(), queue: [], highlighted: [], why: 'The deque is empty, so every distance is final and the bottom-right value is the cheapest cost.', compare: null, message: `Cheapest way to the bottom-right cell: ${result}.` })
  return { input: grid, result, frames }
}

export const code = `minimum cost to reach the bottom-right cell
  set dist to infinity for every cell, and dist[0][0] to 0
  put cell (0, 0) into a deque
  while the deque is not empty
    remove the front cell (r, c)
    for each direction d from 1 to 4 with step (dr, dc)
      let (nr, nc) be the neighbour of (r, c) in direction d
      if (nr, nc) is outside the grid then continue
      cost is 0 if the arrow at (r, c) points in direction d, otherwise 1
      if dist[r][c] + cost < dist[nr][nc] then
        set dist[nr][nc] to dist[r][c] + cost
        if cost is 0 then put (nr, nc) at the front
        otherwise put (nr, nc) at the back
  return dist[m-1][n-1]`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import deque

def min_cost(grid):
    m, n = len(grid), len(grid[0])
    dirs = [(0, 1), (0, -1), (1, 0), (-1, 0)]
    dist = [[float('inf')] * n for _ in range(m)]
    dist[0][0] = 0
    dq = deque([(0, 0)])
    while dq:
        r, c = dq.popleft()
        for d, (dr, dc) in enumerate(dirs, start=1):
            nr, nc = r + dr, c + dc
            if nr < 0 or nc < 0 or nr >= m or nc >= n:
                continue
            cost = 0 if grid[r][c] == d else 1
            if dist[r][c] + cost < dist[nr][nc]:
                dist[nr][nc] = dist[r][c] + cost
                if cost == 0:
                    dq.appendleft((nr, nc))
                else:
                    dq.append((nr, nc))
    return dist[m - 1][n - 1]
`
