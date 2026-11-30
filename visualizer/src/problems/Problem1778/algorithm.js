const MOVES = [['U', -1, 0, 'D'], ['D', 1, 0, 'U'], ['L', 0, -1, 'R'], ['R', 0, 1, 'L']]
const NAME = { U: 'up', D: 'down', L: 'left', R: 'right' }

// Test double for the hidden grid: grid cells are 0 blocked, 1 open, 2 target, -1 robot.
export function makeMaster(grid) {
  const rows = grid.length, cols = grid[0].length
  let r = 0, c = 0
  grid.forEach((row, i) => row.forEach((v, j) => { if (v === -1) { r = i; c = j } }))
  const open = (i, j) => i >= 0 && j >= 0 && i < rows && j < cols && grid[i][j] !== 0
  const step = d => MOVES.find(m => m[0] === d)
  return {
    canMove: d => { const m = step(d); return open(r + m[1], c + m[2]) },
    move: d => { const m = step(d); if (open(r + m[1], c + m[2])) { r += m[1]; c += m[2] } },
    isTarget: () => grid[r][c] === 2,
  }
}

// Explore everything reachable with depth-first search and backtracking, then breadth-first search on what was learned.
export function findShortestPath(master) {
  const key = (i, j) => `${i},${j}`
  const seen = new Set([key(0, 0)])
  let target = master.isTarget() ? [0, 0] : null
  const dfs = (i, j) => {
    for (const [d, di, dj, back] of MOVES) {
      const ni = i + di, nj = j + dj
      if (master.canMove(d) && !seen.has(key(ni, nj))) {
        seen.add(key(ni, nj))
        master.move(d)
        if (target === null && master.isTarget()) target = [ni, nj]
        dfs(ni, nj)
        master.move(back)
      }
    }
  }
  dfs(0, 0)
  if (target === null) return -1
  const dist = new Map([[key(0, 0), 0]])
  const queue = [[0, 0]]
  for (let head = 0; head < queue.length; head++) {
    const [i, j] = queue[head]
    if (i === target[0] && j === target[1]) return dist.get(key(i, j))
    for (const [, di, dj] of MOVES) {
      const k = key(i + di, j + dj)
      if (seen.has(k) && !dist.has(k)) { dist.set(k, dist.get(key(i, j)) + 1); queue.push([i + di, j + dj]) }
    }
  }
  return -1
}

// Input: {"grid": [[...], ...]} with values -1 (robot), 0 (blocked), 1 (open), 2 (target). Exactly one -1 and one 2.
export function parseInput(text) {
  let input
  try { input = JSON.parse(text) } catch { throw new Error('Enter JSON like {"grid": [[-1, 1, 2]]}.') }
  const grid = input?.grid
  if (!Array.isArray(grid) || grid.length < 1 || grid.length > 6) throw new Error('grid has 1 to 6 rows.')
  if (!Array.isArray(grid[0]) || grid[0].length < 1 || grid[0].length > 6) throw new Error('Each row has 1 to 6 cells.')
  const cols = grid[0].length
  if (grid.some(row => !Array.isArray(row) || row.length !== cols)) throw new Error('Every row must have the same length.')
  let robot = 0, target = 0
  for (const row of grid) for (const v of row) {
    if (![-1, 0, 1, 2].includes(v)) throw new Error('Cells are -1 (robot), 0 (blocked), 1 (open) or 2 (target).')
    if (v === -1) robot++
    if (v === 2) target++
  }
  if (robot !== 1 || target !== 1) throw new Error('The grid needs exactly one robot (-1) and one target (2).')
  return { grid }
}

export const code = [
  'explore from the start cell with depth-first search',
  'for each direction d with its offset and its reverse',
  '  if the robot can move d and that cell is not yet seen then',
  '    mark the cell seen and move d',
  '    if the robot is on the target then record it',
  '    explore from the new cell',
  '    move back in the reverse direction',
  'breadth-first search over the seen cells from the start',
  '  pop the next cell; if it is the target, return its distance',
  '  for each neighbour that is seen and has no distance: set it and enqueue',
  'return -1 when no target was found',
].map((text, index) => ({ line: index + 1, text }))

export const python = `from collections import deque

MOVES = [("U", -1, 0, "D"), ("D", 1, 0, "U"), ("L", 0, -1, "R"), ("R", 0, 1, "L")]

def find_shortest_path(master):
    seen = {(0, 0)}
    target = (0, 0) if master.isTarget() else None
    def explore(i, j):
        nonlocal target
        for d, di, dj, back in MOVES:
            ni, nj = i + di, j + dj
            if master.canMove(d) and (ni, nj) not in seen:
                seen.add((ni, nj))
                master.move(d)
                if target is None and master.isTarget():
                    target = (ni, nj)
                explore(ni, nj)
                master.move(back)
    explore(0, 0)
    if target is None:
        return -1
    dist = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        i, j = queue.popleft()
        if (i, j) == target:
            return dist[(i, j)]
        for _, di, dj, _ in MOVES:
            k = (i + di, j + dj)
            if k in seen and k not in dist:
                dist[k] = dist[(i, j)] + 1
                queue.append(k)
    return -1
`

const PY = text => {
  const i = python.split('\n').findIndex(line => line.includes(text))
  if (i < 0) throw new Error(`no Python line: ${text}`)
  return i + 1
}

// One frame per decision: each probe, each step, each step back, and each breadth-first check.
// Coordinates are relative to the start cell, so the start is (0, 0).
export function buildTrace(input) {
  const master = makeMaster(input.grid)
  const key = (i, j) => `${i},${j}`
  const seen = new Set([key(0, 0)])
  const cells = new Map([[key(0, 0), { r: 0, c: 0, kind: 'start' }]])
  let pos = [0, 0]
  let target = master.isTarget() ? [0, 0] : null
  const dist = new Map([[key(0, 0), 0]])
  const queue = [[0, 0]]
  const frames = []
  const snap = extra => ({
    pos: [...pos],
    cells: [...cells.values()].map(cell => ({ ...cell })),
    dist: [...dist.entries()].map(([k, d]) => { const [r, c] = k.split(',').map(Number); return { r, c, d } }),
    queue: queue.map(([r, c]) => [r, c]),
    dir: null,
    focus: null,
    compare: null,
    ...extra,
  })
  frames.push(snap({
    phase: 'start', activeLine: 1, pythonLine: PY('seen = {(0, 0)}'),
    why: 'The robot cannot see the grid, so it must probe its neighbours and remember what it learns.',
    message: 'The robot starts on the start cell. We know nothing else yet.',
  }))

  const explore = (i, j) => {
    for (const [d, di, dj, back] of MOVES) {
      const ni = i + di, nj = j + dj, k = key(ni, nj)
      const open = master.canMove(d)
      const wasSeen = seen.has(k)
      if (!open) cells.set(k, { r: ni, c: nj, kind: 'blocked' })
      const outcome = !open ? 'blocked' : wasSeen ? 'open and seen' : 'open and new'
      const verdict = !open ? 'Blocked, so it stays a wall.' : wasSeen ? 'Open but already seen, so skip it.' : 'Open and new, so step into it.'
      frames.push(snap({
        phase: 'probe', dir: d, activeLine: 3, pythonLine: PY('if master.canMove(d) and'),
        why: 'Before stepping, the robot asks whether this direction is open and not yet explored.',
        compare: { left: { label: `Cell ${NAME[d]}`, value: outcome }, right: { label: 'Wanted', value: 'open and new' }, op: '=', verdict },
        message: `Ask about the cell ${NAME[d]} of the current position. ${verdict}`,
      }))
      if (open && !wasSeen) {
        seen.add(k)
        cells.set(k, { r: ni, c: nj, kind: 'open' })
        master.move(d)
        pos = [ni, nj]
        frames.push(snap({
          phase: 'enter', dir: d, activeLine: 4, pythonLine: PY('master.move(d)'),
          why: 'Stepping into a new open cell lets us learn its neighbours from there.',
          message: `Move ${NAME[d]} into the new cell.`,
        }))
        if (target === null && master.isTarget()) {
          target = [ni, nj]
          cells.set(k, { r: ni, c: nj, kind: 'target' })
          frames.push(snap({
            phase: 'target', dir: d, activeLine: 5, pythonLine: PY('target = (ni, nj)'),
            why: 'The robot reports it is on the target, so this cell is the destination we need a distance to.',
            message: 'This cell is the target. Its distance will come from the search that follows.',
          }))
        }
        explore(ni, nj)
        master.move(back)
        pos = [i, j]
        frames.push(snap({
          phase: 'back', dir: back, activeLine: 7, pythonLine: PY('master.move(back)'),
          why: 'The other directions from the previous cell are still unexplored, so the robot returns.',
          message: `Move ${NAME[back]} back to the previous cell and keep probing there.`,
        }))
      }
    }
  }
  explore(0, 0)

  if (target === null) {
    frames.push(snap({
      phase: 'done', activeLine: 11, pythonLine: PY('return -1'),
      why: 'Every reachable cell has been explored and none is the target, so no path exists.',
      message: 'The target was never found, so the answer is -1.', result: -1,
    }))
    return { input, result: -1, frames }
  }

  frames.push(snap({
    phase: 'bfs', activeLine: 8, pythonLine: PY('dist = {(0, 0): 0}'), focus: [0, 0],
    why: 'Now every cell is known, so breadth first search finds the fewest steps to the target.',
    message: 'Start the breadth-first search from the start cell, which has distance 0.',
  }))

  for (let head = 0; head < queue.length; head++) {
    const [i, j] = queue[head]
    if (i === target[0] && j === target[1]) {
      const result = dist.get(key(i, j))
      frames.push(snap({
        phase: 'done', activeLine: 9, pythonLine: PY('return dist[(i, j)]'), focus: [i, j],
        why: 'The target is the first cell popped, so its distance is the shortest one.',
        message: `The shortest path has ${result} step(s).`, result,
      }))
      return { input, result, frames }
    }
    frames.push(snap({
      phase: 'pop', activeLine: 9, pythonLine: PY('i, j = queue.popleft()'), focus: [i, j],
      why: 'Taking the oldest cell from the queue keeps distances in order of steps.',
      message: `Pop the cell at (${i}, ${j}), which is ${dist.get(key(i, j))} step(s) away.`,
    }))
    for (const [, di, dj] of MOVES) {
      const nr = i + di, nc = j + dj, k = key(nr, nc)
      if (!seen.has(k)) continue
      const known = dist.has(k) ? dist.get(k) : null
      const fresh = known === null
      if (fresh) { dist.set(k, dist.get(key(i, j)) + 1); queue.push([nr, nc]) }
      frames.push(snap({
        phase: fresh ? 'relax' : 'skip', activeLine: 10, pythonLine: PY(fresh ? 'dist[k] = dist[(i, j)] + 1' : 'if k in seen and k not in dist'),
        focus: [nr, nc],
        why: fresh ? 'A neighbour with no distance yet is reached for the first time by this route, so it gets the shorter one.' : 'This neighbour already has a distance from an earlier cell, which is never longer.',
        compare: {
          left: { label: `Known distance to (${nr}, ${nc})`, value: known },
          right: { label: 'Unreached', value: null },
          op: fresh ? '=' : '≠',
          verdict: fresh ? `Unreached, so it becomes ${dist.get(k)} step(s).` : 'Already reached, so keep the earlier distance.',
        },
        message: fresh ? `Set (${nr}, ${nc}) to ${dist.get(k)} step(s) and queue it.` : `(${nr}, ${nc}) already has ${known} step(s), so leave it.`,
      }))
    }
  }

  frames.push(snap({
    phase: 'done', activeLine: 11, pythonLine: PY('return -1'),
    why: 'The queue is empty without reaching the target, so the answer is -1.',
    message: 'The target cannot be reached through known cells.', result: -1,
  }))
  return { input, result: -1, frames }
}
