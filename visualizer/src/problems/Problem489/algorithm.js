// Robot Room Cleaner: the algorithm never sees the room. It may only call
//   move()      - step forward if the cell ahead is open (returns true) or stay (false)
//   turnRight() - rotate 90 degrees clockwise (facing 0 = up, 1 = right, 2 = down, 3 = left)
//   clean()     - clean the current cell
// Backtracking DFS over relative cells, restoring position and facing after every branch.
// This teaching trace simulates the room so the visual can show the real position; the
// algorithm below touches the room only through the API.

export const phases = [
  { id: 'init', label: 'Start', description: 'The robot starts at an open cell facing up. Relative coordinates put it at (0, 0).' },
  { id: 'enter', label: 'Enter cell', description: 'Mark this cell visited and clean it.' },
  { id: 'probe', label: 'Probe direction', description: 'Look one step ahead in the current direction: skip known cells, otherwise try move().' },
  { id: 'return', label: 'Walk back', description: 'After the branch, turn around, step back, and turn to face the same direction again.' },
  { id: 'turn', label: 'Turn right', description: 'Rotate to the next direction; after four turns the robot faces where it started.' },
  { id: 'done', label: 'Done', description: 'Every cell reachable from the start is cleaned, and the robot is back at the start facing up.' },
]

// Official constraints (unverified here: the statement is not in the local archive): the room is
// a rectangle of 0s and 1s with at least one open cell. The teaching start is the first 1 in
// row-major order, since the official start is hidden.
// VISUAL LIMIT: the trace stores the cleaned set in every frame, so rooms are capped at 400 cells.
export const ROOM_CELL_LIMIT = 400
export const TRACE_FRAME_BUDGET = 60000

export function parseInput(text) {
  let room
  try {
    room = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of rows, for example [[1,1],[1,0]].')
  }
  if (!Array.isArray(room) || room.length === 0) throw new Error('room must be a non-empty array of rows.')
  const cols = Array.isArray(room[0]) ? room[0].length : 0
  if (cols === 0) throw new Error('Each row of room must be a non-empty array.')
  if (!room.every(row => Array.isArray(row) && row.length === cols && row.every(cell => cell === 0 || cell === 1))) {
    throw new Error('room must be rectangular and contain only 0 (wall) and 1 (open).')
  }
  if (room.length * cols > ROOM_CELL_LIMIT) {
    throw new Error(`VISUAL LIMIT: rooms are limited to ${ROOM_CELL_LIMIT} cells in this trace (the cleaned set is copied into every step).`)
  }
  if (!room.some(row => row.includes(1))) throw new Error('room needs at least one open (1) cell for the robot.')
  return room
}

const DIRS = [[-1, 0], [0, 1], [1, 0], [0, -1]]
const LABELS = ['up', 'right', 'down', 'left']

export function buildTrace(room) {
  const rows = room.length
  const cols = room[0].length
  let startRow = -1
  let startCol = -1
  outer: for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (room[r][c] === 1) {
        startRow = r
        startCol = c
        break outer
      }
    }
  }

  const robot = { row: startRow, col: startCol, facing: 0 }
  const cleanedKeys = []
  const cleanedSet = new Set()
  const visited = new Set()
  const frames = []
  let calls = 0
  let lastCall = 'none yet'

  const push = fields => {
    if (frames.length >= TRACE_FRAME_BUDGET) {
      throw new Error(`VISUAL LIMIT: this room needs more than ${TRACE_FRAME_BUDGET} steps to show.`)
    }
    frames.push({
      phase: 'init', activeLine: 2, cell: null, probe: null, direction: null, done: false,
      message: '',
      ...fields,
      robot: { ...robot },
      cleaned: [...cleanedKeys],
      calls,
      lastCall,
    })
  }

  // The robot-facing API. The algorithm only calls these four methods.
  const api = {
    move() {
      calls++
      const [dr, dc] = DIRS[robot.facing]
      const nr = robot.row + dr
      const nc = robot.col + dc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && room[nr][nc] === 1) {
        robot.row = nr
        robot.col = nc
        lastCall = 'move() returned true'
        return true
      }
      lastCall = 'move() returned false'
      return false
    },
    turnRight() {
      calls++
      robot.facing = (robot.facing + 1) % 4
      lastCall = 'turnRight()'
    },
    clean() {
      calls++
      const key = `${robot.row},${robot.col}`
      if (!cleanedSet.has(key)) {
        cleanedSet.add(key)
        cleanedKeys.push(key)
      }
      lastCall = 'clean()'
    },
  }

  // cell is relative to the start, so the visited set does not depend on the room layout.
  function backtrack(cell, facing) {
    visited.add(`${cell[0]},${cell[1]}`)
    push({ phase: 'enter', activeLine: 4, cell, why: `The robot enters relative cell (${cell[0]}, ${cell[1]}). It is marked visited so no later branch enters it again.`, message: `Enter relative cell (${cell[0]}, ${cell[1]}): mark it visited.` })
    api.clean()
    push({ phase: 'enter', activeLine: 5, cell, why: `The robot cleans the cell it stands on. The cleaned set now holds ${cleanedKeys.length} cell${cleanedKeys.length === 1 ? '' : 's'}.`, message: 'robot.clean() on this cell.' })

    for (let i = 0; i < 4; i++) {
      const direction = (facing + i) % 4
      const next = [cell[0] + DIRS[direction][0], cell[1] + DIRS[direction][1]]
      const nextKey = `${next[0]},${next[1]}`
      if (visited.has(nextKey)) {
        push({ phase: 'probe', activeLine: 9, cell, probe: 'known', direction,why: `The cell ahead in direction ${LABELS[direction]} is already visited, so the loop skips it without spending a move() call.`, 
          message: `Facing ${LABELS[direction]}: that cell is already visited, so move() is not called.` })
      } else {
        const moved = api.move()
        push({ phase: 'probe', activeLine: 9, cell, probe: moved ? 'moved' : 'blocked', direction,why: moved ? `move() succeeded, so the robot stands on a new open cell and the recursion enters it next.` : `move() returned false: a wall blocks that direction, so the robot stays where it is and the loop goes on.`, 
          message: moved
            ? `Facing ${LABELS[direction]}: move() succeeded, so recurse into (${next[0]}, ${next[1]}).`
            : `Facing ${LABELS[direction]}: move() is blocked by a wall.` })
        if (moved) {
          backtrack(next, direction)
          api.turnRight()
          api.turnRight()
          api.move()
          api.turnRight()
          api.turnRight()
          push({ phase: 'return', activeLine: 11, cell, direction,why: `The recursion from this branch has stopped, so the loop backtracks: the robot turns around, steps back, and turns to face ${LABELS[direction]} again.`, 
            message: `Back at (${cell[0]}, ${cell[1]}) facing ${LABELS[direction]} again.` })
        }
      }
      api.turnRight()
      push({ phase: 'turn', activeLine: 12, cell, direction,why: `The loop has finished this direction, so the robot turns right to try the next one, ${LABELS[(direction + 1) % 4]}.`, 
        message: `Turn right: next direction is ${LABELS[(direction + 1) % 4]}.` })
    }
  }

  push({ phase: 'init', activeLine: 2, why: `We walk the room by recursion and repeat the same routine at each cell: clean it, try the four directions, and walk back after each branch. The loop stops when every reachable cell is clean. The robot starts at the first open cell facing up.`, message: `Robot starts at the open cell (${startRow}, ${startCol}) facing up.` })
  backtrack([0, 0], 0)
  push({ phase: 'done', activeLine: 13, done: true,why: `The loop stops here: all four directions were tried at the start, so no open cell is left to enter.`, 
    message: `All ${cleanedKeys.length} reachable cells are clean. The robot is back at its start, facing up.` })

  return {
    input: room,
    result: {
      cleaned: [...cleanedKeys].sort(),
      row: robot.row,
      col: robot.col,
      facing: robot.facing,
    },
    frames,
  }
}

export const code = [
  'FUNCTION cleanRoom(robot)',
  '  visited ← empty set of cells, relative to the start cell',
  '  FUNCTION backtrack(cell, facing)',
  '    ADD cell TO visited',
  '    robot.clean()',
  '    FOR i FROM 0 TO 3',
  '      direction ← (facing + i) mod 4',
  '      next ← cell one step in direction',
  '      IF next NOT IN visited AND robot.move() THEN',
  '        backtrack(next, direction)',
  '        return: turn around, move back, turn around again',
  '      robot.turnRight()',
  '  backtrack(start cell, facing up)',
]

export const python = `def clean_room(robot):
    visited = set()
    dirs = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    def backtrack(cell, facing):
        visited.add(cell)
        robot.clean()
        for i in range(4):
            direction = (facing + i) % 4
            nxt = (cell[0] + dirs[direction][0], cell[1] + dirs[direction][1])
            if nxt not in visited and robot.move():
                backtrack(nxt, direction)
                robot.turnRight()
                robot.turnRight()
                robot.move()
                robot.turnRight()
                robot.turnRight()
            robot.turnRight()
    backtrack((0, 0), 0)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 17, 13: 18 }
