// Reading used here: a land cell escapes if some path of land cells leads from it to an edge cell of the grid, because
// standing on an edge land cell already lets you step off. So we start from every land cell on the edge, spread through
// neighbouring land cells, and count the land cells the spreading never touches.
export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with a grid key.')
  const { grid } = input
  if (!Array.isArray(grid) || grid.length < 1 || grid.length > 8) throw new Error('grid has 1 to 8 rows.')
  const width = Array.isArray(grid[0]) ? grid[0].length : 0
  if (width < 1 || width > 8) throw new Error('Each row has 1 to 8 cells.')
  for (const row of grid) {
    if (!Array.isArray(row) || row.length !== width) throw new Error('Every row must have the same length.')
    for (const v of row) if (v !== 0 && v !== 1) throw new Error('Cells are 0 (sea) or 1 (land).')
  }
  return { grid }
}

const NEIGHBOURS = [[1, 0], [-1, 0], [0, 1], [0, -1]]

// Breadth-first spread from the edge land cells. The queue holds land cells whose neighbours are still to be checked.
export function buildTrace({ grid }) {
  const m = grid.length
  const n = grid[0].length
  const reached = grid.map(row => row.map(() => false))
  const queue = []
  const frames = []
  const isEdge = (i, j) => i === 0 || j === 0 || i === m - 1 || j === n - 1
  const snap = extra => ({ reached: reached.map(row => row.slice()), queued: queue.length, count: null, cell: null, neighbour: null, compare: null, why: null, ...extra })
  const landTotal = grid.reduce((sum, row) => sum + row.reduce((s, v) => s + v, 0), 0)

  frames.push(snap({ pythonLine: PY('seen = [[False]'), phase: 'start', activeLine: L('mark every land cell on the edge as reached'), message: `The grid has ${landTotal} land cell${landTotal === 1 ? '' : 's'}. Start from the land cells touching the edge.` }))

  for (let i = 0; i < m; i += 1) {
    for (let j = 0; j < n; j += 1) {
      if (!isEdge(i, j) || grid[i][j] !== 1) continue
      reached[i][j] = true
      queue.push([i, j])
      frames.push(snap({ pythonLine: PY('seen[i][j] = True'), phase: 'seed', activeLine: L('mark every land cell on the edge as reached'), cell: [i, j],
        message: `Land on the edge at row ${i}, column ${j}. It can step off, so it counts as escaping.`, why: 'Any land cell on the edge can leave the grid in one move, so it and its land neighbours are reached.' }))
    }
  }

  while (queue.length > 0) {
    const [i, j] = queue.shift()
    frames.push(snap({ pythonLine: PY('i, j = queue.popleft()'), phase: 'visit', activeLine: L('take a reached cell and look at its neighbours'), cell: [i, j],
      message: `Take the reached land cell at row ${i}, column ${j} and look at the cells next to it.`, why: 'Each reached cell can pass its escape to the land cells beside it.' }))
    for (const [di, dj] of NEIGHBOURS) {
      const ni = i + di
      const nj = j + dj
      if (ni < 0 || nj < 0 || ni >= m || nj >= n) continue
      const value = grid[ni][nj]
      const isNewLand = value === 1 && !reached[ni][nj]
      const verdict = value === 0
        ? 'Sea, so nothing is reached there.'
        : isNewLand ? 'Land not reached yet, so it escapes too and joins the queue.' : 'Land already reached, so there is nothing new.'
      frames.push(snap({ pythonLine: PY('grid[ni][nj] == 1 and not seen[ni][nj]'), phase: 'compare', activeLine: L('a neighbour that is land and not reached yet'), cell: [i, j], neighbour: [ni, nj],
        compare: { left: { label: `Neighbour at row ${ni}, column ${nj}`, value }, right: { label: 'Land value', value: 1 }, op: value === 1 ? '=' : '≠', verdict },
        message: verdict }))
      if (isNewLand) {
        reached[ni][nj] = true
        queue.push([ni, nj])
        frames.push(snap({ pythonLine: PY('seen[ni][nj] = True'), phase: 'mark', activeLine: L('mark it and queue it'), cell: [ni, nj], neighbour: [ni, nj],
          message: `Mark the land at row ${ni}, column ${nj} as reached and queue it.`, why: 'Marking first means no cell is queued twice.' }))
      }
    }
  }

  let enclosed = 0
  for (let i = 0; i < m; i += 1) for (let j = 0; j < n; j += 1) if (grid[i][j] === 1 && !reached[i][j]) enclosed += 1
  frames.push(snap({ pythonLine: PY('return sum('), phase: 'done', activeLine: L('count land cells that were never reached'), count: enclosed,
    message: `${enclosed} land cell${enclosed === 1 ? ' is' : 's are'} never reached, so ${enclosed === 1 ? 'it is' : 'they are'} enclosed.`,
    why: 'Land that the spread never touched is surrounded by sea or by other enclosed land.' }))
  return { input: { grid }, result: enclosed, frames }
}

export const code = `count land cells that cannot reach the edge
  reached = a grid of false, same size as the grid
  queue = empty
  mark every land cell on the edge as reached and queue it
  while the queue is not empty
    take a reached cell and look at its neighbours
    for each neighbour inside the grid
      a neighbour that is land and not reached yet
        mark it and queue it
  count land cells that were never reached`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => {
  const index = code.findIndex(c => c.text.includes(s))
  if (index < 0) throw new Error(`Missing pseudocode line: ${s}`)
  return index + 1
}

export const python = `def num_enclaves(grid):
    m, n = len(grid), len(grid[0])
    seen = [[False] * n for _ in range(m)]
    queue = deque()
    for i in range(m):
        for j in range(n):
            if (i in (0, m - 1) or j in (0, n - 1)) and grid[i][j] == 1:
                seen[i][j] = True
                queue.append((i, j))
    while queue:
        i, j = queue.popleft()
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ni, nj = i + di, j + dj
            if 0 <= ni < m and 0 <= nj < n and grid[ni][nj] == 1 and not seen[ni][nj]:
                seen[ni][nj] = True
                queue.append((ni, nj))
    return sum(grid[i][j] == 1 and not seen[i][j] for i in range(m) for j in range(n))
`

const PY = s => {
  const index = python.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error(`Missing python line: ${s}`)
  return index + 1
}
