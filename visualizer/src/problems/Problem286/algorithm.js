// Multi-source breadth-first search from every gate; each empty room gets its distance to the nearest gate.
// Input text: a grid of rows, or [grid]. Cell values: -1 wall, 0 gate, INF empty room.
// Official constraints: not verified (no cached statement text for this problem).
// Assumed for validation: a rectangular grid whose cells are only -1, 0 or INF.

const INF = 2147483647

export const phases = [
  { id: 'init', label: 'Start', description: 'Put every gate in the queue; gates are distance zero.' },
  { id: 'pop', label: 'Take next cell', description: 'Remove the oldest cell from the queue; its distance is final.' },
  { id: 'inspect', label: 'Inspect neighbour', description: 'Look at one neighbour: an empty room is set, anything else is skipped.' },
  { id: 'set', label: 'Set distance', description: 'The empty room is one step farther than the cell that reached it.' },
  { id: 'enqueue', label: 'Enqueue room', description: 'Queue the newly set room so its own neighbours are reached later.' },
  { id: 'done', label: 'Complete', description: 'The queue is empty; each reachable room holds its nearest-gate distance.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON: a grid of rows, or [grid].')
  }
  const rows = Array.isArray(parsed) && Array.isArray(parsed[0]) && Array.isArray(parsed[0][0]) ? parsed[0] : parsed
  if (!Array.isArray(rows) || rows.length === 0 || !rows.every(Array.isArray)) throw new Error('The grid must be a non-empty array of rows.')
  const width = rows[0].length
  if (width === 0 || !rows.every(row => row.length === width)) throw new Error('Every row must have the same non-zero length.')
  if (!rows.every(row => row.every(value => value === -1 || value === 0 || value === INF))) {
    throw new Error('Cells must be -1 (wall), 0 (gate) or 2147483647 (empty room).')
  }
  return rows.map(row => [...row])
}

export function buildTrace(grid) {
  const rooms = grid.map(row => [...row])
  const rowsCount = rooms.length
  const colsCount = rooms[0].length
  const queue = []
  for (let r = 0; r < rowsCount; r += 1) {
    for (let c = 0; c < colsCount; c += 1) if (rooms[r][c] === 0) queue.push([r, c])
  }
  const frames = []
  let head = 0
  let active = null
  let neighbour = null
  const emit = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    rooms: rooms.map(row => [...row]),
    queue: queue.slice(head).map(cell => [...cell]),
    active: active ? [...active] : null,
    neighbour: neighbour ? [...neighbour] : null,
    why: extra.why ?? null,
    compare: extra.compare ?? null,
  })

  emit('init', 2, `Start with ${queue.length} gate${queue.length === 1 ? '' : 's'} in the queue.`, { why: 'Every gate is a distance zero source, so the search starts from all of them together.' })
  while (head < queue.length) {
    active = queue[head]
    head += 1
    neighbour = null
    const [row, col] = active
    emit('pop', 4, `Take the cell (${row}, ${col}) from the front of the queue; its distance is final.`, { why: 'The queue is first in, first out, so this cell has the smallest distance among those waiting.' })
    for (const [nr, nc] of [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]]) {
      if (nr < 0 || nc < 0 || nr >= rowsCount || nc >= colsCount) continue
      neighbour = [nr, nc]
      if (rooms[nr][nc] === INF) {
        emit('inspect', 6, `Cell (${nr}, ${nc}) is an empty room that no gate has reached yet.`, { why: 'An empty room no gate has reached yet needs a distance, so the search sets it now.', compare: { left: { label: 'Cell value', value: rooms[nr][nc] }, right: { label: 'Empty room', value: INF }, op: '=', verdict: 'Empty room, so it gets a distance.' } })
        rooms[nr][nc] = rooms[row][col] + 1
        emit('set', 7, `Set cell (${nr}, ${nc}) to distance ${rooms[nr][nc]}, one step past the cell we came from.`, { why: 'Each move costs one step, so this room is one more than the cell that reached it.' })
        queue.push([nr, nc])
        emit('enqueue', 8, `Add cell (${nr}, ${nc}) to the back of the queue so its neighbours are reached later.`, { why: 'The new room must spread its distance to its own neighbours, so it waits at the back of the queue.' })
      } else {
        const kind = rooms[nr][nc] === -1 ? 'a wall' : rooms[nr][nc] === 0 ? 'a gate' : 'already set'
        emit('inspect', 6, `Cell (${nr}, ${nc}) is ${kind}, so skip it.`, { why: 'A wall or a cell that already has a distance cannot be improved by this search, so it is skipped.', compare: { left: { label: 'Cell value', value: rooms[nr][nc] }, right: { label: 'Empty room', value: INF }, op: '≠', verdict: 'Not empty, so skip it.' } })
      }
    }
    neighbour = null
  }
  active = null
  emit('done', 9, 'The queue is empty. Every reachable room has its nearest-gate distance.', { why: 'Rooms are reached in order of distance, so each room was first reached from its nearest gate.' })
  return { input: grid, result: rooms, frames }
}

export const code = [
  'FUNCTION wallsAndGates(rooms)',
  '  queue ← all gate cells (value 0), in row order',
  '  WHILE queue is not empty',
  '    (row, col) ← remove the front cell of queue',
  '    FOR EACH neighbour (nr, nc) of (row, col) inside the grid',
  '      IF rooms[nr][nc] is an empty room (INF) THEN',
  '        rooms[nr][nc] ← rooms[row][col] + 1',
  '        add (nr, nc) to the back of queue',
  '  RETURN rooms',
]

export const python = `from collections import deque

INF = 2147483647


def walls_and_gates(rooms):
    if not rooms or not rooms[0]:
        return rooms
    queue = deque()
    for r, row in enumerate(rooms):
        for c, value in enumerate(row):
            if value == 0:
                queue.append((r, c))
    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= nr < len(rooms) and 0 <= nc < len(rooms[0]) and rooms[nr][nc] == INF:
                rooms[nr][nc] = rooms[r][c] + 1
                queue.append((nr, nc))
    return rooms`

// Pseudocode line -> Python line (1-based), for every line a frame highlights.
export const pythonLineMap = { 1: 6, 2: 10, 3: 14, 4: 15, 5: 16, 6: 17, 7: 18, 8: 19, 9: 20 }
