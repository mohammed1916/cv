// The Maze: a ball rolls in a direction until the next cell is a wall or the edge, so it can only
// stop at a wall or boundary. Breadth-first search over stopping cells answers whether the ball
// can stop exactly at the destination.

export const phases = [
  { id: 'init', label: 'Start', description: 'The ball is at the start cell. Queue it and mark it visited.' },
  { id: 'pop', label: 'Dequeue stop', description: 'Take the next stopping cell from the queue.' },
  { id: 'check', label: 'Check destination', description: 'Passing over the destination is not enough: the ball must stop there.' },
  { id: 'roll', label: 'Roll', description: 'Roll in one direction through open cells until the next cell is a wall or the edge.' },
  { id: 'enqueue', label: 'New stop', description: 'A stop not seen before joins the queue. A seen stop is skipped.' },
  { id: 'done', label: 'Decide', description: 'Return true when a stop equals the destination; false when the queue empties first.' },
]

// Official constraints (unverified here: the statement is not in the local archive): a rectangle of
// 0 (empty) and 1 (wall) cells, with start and destination inside the maze.
// VISUAL LIMIT: each step copies the visited set, so mazes are capped at 400 cells in this trace.
export const MAZE_CELL_LIMIT = 400

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON object with maze, start and destination.')
  }
  const { maze, start, destination } = data ?? {}
  if (!Array.isArray(maze) || maze.length === 0) throw new Error('maze must be a non-empty array of rows.')
  const cols = Array.isArray(maze[0]) ? maze[0].length : 0
  if (cols === 0) throw new Error('Each row of maze must be a non-empty array.')
  if (!maze.every(row => Array.isArray(row) && row.length === cols && row.every(cell => cell === 0 || cell === 1))) {
    throw new Error('maze must be rectangular and contain only 0 (empty) and 1 (wall).')
  }
  const inside = point => Array.isArray(point) && point.length === 2 && Number.isInteger(point[0]) && Number.isInteger(point[1])
    && point[0] >= 0 && point[0] < maze.length && point[1] >= 0 && point[1] < cols
  if (!inside(start)) throw new Error('start must be [row, col] inside the maze.')
  if (!inside(destination)) throw new Error('destination must be [row, col] inside the maze.')
  if (maze.length * cols > MAZE_CELL_LIMIT) {
    throw new Error(`VISUAL LIMIT: mazes are limited to ${MAZE_CELL_LIMIT} cells in this trace (the visited set is copied into every step).`)
  }
  return { maze, start, destination }
}

const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]]
const LABELS = ['up', 'down', 'left', 'right']
const keyOf = cell => `${cell[0]},${cell[1]}`

export function buildTrace({ maze, start, destination }) {
  const rows = maze.length
  const cols = maze[0].length
  const frames = []
  const queue = [start]
  const visited = new Set([keyOf(start)])
  let head = 0

  const push = fields => frames.push({
    phase: 'init', activeLine: 2, cell: null, dir: null, stop: null, added: null,
    winner: null, done: false, message: '',
    ...fields,
    queue: queue.slice(head).map(cell => [...cell]),
    visited: [...visited],
  })

  // Roll from cell in dir: keep moving while the next cell is open and inside the maze.
  function roll(cell, [dr, dc]) {
    let r = cell[0]
    let c = cell[1]
    for (;;) {
      const nr = r + dr
      const nc = c + dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || maze[nr][nc] === 1) break
      r = nr
      c = nc
    }
    return [r, c]
  }

  push({ phase: 'init', activeLine: 2, cell: start, why: 'We roll the ball from stop to stop and repeat: take the next stop from the queue, roll in each direction, and queue any new stop. This stops when the destination is a stop or the queue is empty. The ball starts at the first stop.', 
    message: `Ball starts at (${start[0]}, ${start[1]}). The start is the first stopping cell.` })

  while (head < queue.length) {
    const cell = queue[head++]
    push({ phase: 'pop', activeLine: 4, cell,  why: `Dequeue (${cell[0]}, ${cell[1]}): this is a place the ball can stop, so its four rolls are explored next.`, message: `Dequeue (${cell[0]}, ${cell[1]}): the ball stops here.` })

    if (cell[0] === destination[0] && cell[1] === destination[1]) {
      push({ phase: 'done', activeLine: 5, cell, winner: true, done: true, why: 'The loop stops here: the ball has stopped exactly on the destination, so the search returns true.', 
        message: `The ball stopped at the destination (${destination[0]}, ${destination[1]}).` })
      return { input: { maze, start, destination }, result: true, frames }
    }
    push({ phase: 'check', activeLine: 5, cell, why: 'Passing over the destination is not enough: the ball has to stop there. This stop is not the destination, so the search keeps going from it.', compare: { left: { label: 'Stop', value: `(${cell[0]}, ${cell[1]})` }, right: { label: 'Destination', value: `(${destination[0]}, ${destination[1]})` }, op: '≠', verdict: 'Different, so keep exploring.' },
      message: `(${cell[0]}, ${cell[1]}) is not the destination, so keep exploring.` })

    DIRS.forEach((dir, index) => {
      const stop = roll(cell, dir)
      push({ phase: 'roll', activeLine: 7, cell, dir: LABELS[index], stop, why: `Rolling ${LABELS[index]} keeps moving through open cells, and the ball stops at (${stop[0]}, ${stop[1]}) because the next cell is a wall or the edge.`, 
        message: `Roll ${LABELS[index]} from (${cell[0]}, ${cell[1]}): stops at (${stop[0]}, ${stop[1]}).` })
      const added = !visited.has(keyOf(stop))
      if (added) {
        visited.add(keyOf(stop))
        queue.push(stop)
      }
      push({ phase: 'enqueue', activeLine: 8, cell, dir: LABELS[index], stop, added, why: added ? `(${stop[0]}, ${stop[1]}) is a stop the search has not seen, so it joins the queue. The loop goes on to the next direction.` : `(${stop[0]}, ${stop[1]}) was already queued, so it is not added again. The loop goes on to the next direction.`, 
        message: added
          ? `(${stop[0]}, ${stop[1]}) is new: enqueue it.`
          : `(${stop[0]}, ${stop[1]}) was already seen: skip it.` })
    })
  }

  push({ phase: 'done', activeLine: 9, winner: false, done: true, why: 'The loop stops here because the queue is empty: every reachable stop was checked and none was the destination.', 
    message: 'The queue is empty and the destination was never a stopping cell: false.' })
  return { input: { maze, start, destination }, result: false, frames }
}

export const code = [
  'FUNCTION hasPath(maze, start, destination)',
  '  queue ← [start]; visited ← {start}',
  '  WHILE queue is not empty DO',
  '    cell ← dequeue(queue)',
  '    IF cell = destination THEN RETURN true',
  '    FOR EACH direction IN up, down, left, right DO',
  '      stop ← roll cell in that direction until a wall or the edge',
  '      IF stop NOT IN visited THEN add stop to visited and enqueue it',
  '  RETURN false',
]

export const python = `from collections import deque

def has_path(maze, start, destination):
    rows, cols = len(maze), len(maze[0])
    dest = tuple(destination)
    queue = deque([tuple(start)])
    visited = {tuple(start)}
    while queue:
        r, c = queue.popleft()
        if (r, c) == dest:
            return True
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc = r, c
            while 0 <= nr + dr < rows and 0 <= nc + dc < cols and maze[nr + dr][nc + dc] == 0:
                nr, nc = nr + dr, nc + dc
            if (nr, nc) not in visited:
                visited.add((nr, nc))
                queue.append((nr, nc))
    return False`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 6, 3: 8, 4: 9, 5: 10, 6: 12, 7: 14, 8: 16, 9: 19 }
