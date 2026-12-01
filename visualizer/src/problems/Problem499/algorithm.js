// Shortest rolling route: a ball rolls u, l, r or d until it hits a wall or drops into the hole.
// Dijkstra over states (distance, path) finds the shortest distance; ties go to the smaller path.

export const phases = [
  { id: 'init', label: 'Start ball', description: 'Put the ball in the heap with distance 0 and an empty path.' },
  { id: 'pop', label: 'Pop best entry', description: 'Take the entry with the smallest (distance, path) pair from the heap.' },
  { id: 'skip', label: 'Skip stale entry', description: 'This cell was already finalized with a better pair, so ignore the entry.' },
  { id: 'finalize', label: 'Finalize cell', description: 'The first pair popped for a cell is its best route, so record it.' },
  { id: 'roll', label: 'Roll', description: 'Roll the ball in one direction until it stops at a wall or falls into the hole.' },
  { id: 'push', label: 'Push route', description: 'A roll that moved the ball adds a new candidate route to the heap.' },
  { id: 'done', label: 'Complete', description: 'Return the route to the hole, or report that no route exists.' },
]

const NOT_EMPTY = 'Enter JSON with maze (rows of 0 and 1), ball and hole ([row, column] each).'

// Constraints used here (not checked against a local statement copy, so treated as unverified):
// maze is a non-empty rectangle of 0 (empty) and 1 (wall), with at most 100 rows and 100 columns;
// ball and hole are distinct empty cells inside the maze.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error(NOT_EMPTY)
  }
  const { maze, ball, hole } = parsed ?? {}
  if (!Array.isArray(maze) || maze.length === 0 || !maze.every(row => Array.isArray(row))) throw new Error('maze must be a non-empty array of rows.')
  const cols = maze[0].length
  if (cols === 0 || maze.some(row => row.length !== cols)) throw new Error('Every maze row must have the same number of cells.')
  if (maze.length > 100 || cols > 100) throw new Error('The maze may be at most 100 by 100 cells.')
  if (!maze.every(row => row.every(value => value === 0 || value === 1))) throw new Error('Maze cells must be 0 (empty) or 1 (wall).')
  const inside = cell => Array.isArray(cell) && cell.length === 2 && Number.isInteger(cell[0]) && Number.isInteger(cell[1])
    && cell[0] >= 0 && cell[0] < maze.length && cell[1] >= 0 && cell[1] < cols
  if (!inside(ball)) throw new Error('ball must be [row, column] inside the maze.')
  if (!inside(hole)) throw new Error('hole must be [row, column] inside the maze.')
  if (maze[ball[0]][ball[1]] !== 0) throw new Error('The ball must start on an empty cell.')
  if (maze[hole[0]][hole[1]] !== 0) throw new Error('The hole must be on an empty cell.')
  if (ball[0] === hole[0] && ball[1] === hole[1]) throw new Error('The ball and the hole must be in different cells.')
  return { maze, ball, hole }
}

export const MOVES = [[-1, 0, 'u'], [0, -1, 'l'], [0, 1, 'r'], [1, 0, 'd']]

function beforeEntry(a, b) {
  return a.dist !== b.dist ? a.dist < b.dist : a.path < b.path
}

export function buildTrace({ maze, ball, hole }) {
  const frames = []
  const rows = maze.length
  const cols = maze[0].length
  const heap = [{ dist: 0, path: '', r: ball[0], c: ball[1] }]
  const finalized = new Map()
  const key = (r, c) => `${r},${c}`
  const snapshot = (fields) => frames.push({
    cell: null, dist: null, path: null, roll: null, popped: null, why: null, compare: null,
    ...fields,
    heap: heap.map(entry => ({ ...entry })),
    finalized: Object.fromEntries(finalized),
    best: finalized.get(key(hole[0], hole[1])) ?? null,
  })

  snapshot({ phase: 'init', activeLine: 2,
    why: `We do this step and repeat it until the hole is the cell we pop from the heap, or the heap runs out. The ball starts at (${ball[0]},${ball[1]}) with distance 0 and an empty path, so the heap holds only that start.`,
    message: 'Put the ball at its start with distance 0 and an empty path.' })

  while (heap.length > 0) {
    let bestIndex = 0
    for (let i = 1; i < heap.length; i++) if (beforeEntry(heap[i], heap[bestIndex])) bestIndex = i
    const entry = heap.splice(bestIndex, 1)[0]
    const { dist, path, r, c } = entry
    snapshot({ phase: 'pop', activeLine: 5, cell: [r, c], dist, path, popped: { ...entry },
      why: `The heap gives the smallest (distance, path) pair, which is (${dist}, "${path || 'empty'}") from cell (${r},${c}). Taking the smallest first means the first pop of a cell is its shortest route.`,
      message: `Pop (${r},${c}) with distance ${dist} and path "${path || 'empty'}".` })

    if (finalized.has(key(r, c))) {
      snapshot({ phase: 'skip', activeLine: 6, cell: [r, c], dist, path,
        why: `The cell (${r},${c}) was already finalized by an earlier, shorter or equal pop. This entry is an older, longer copy, so the loop skips it and does not roll from it again.`,
        message: `(${r},${c}) is already finalized, so skip this entry.` })
      continue
    }

    finalized.set(key(r, c), path)
    snapshot({ phase: 'finalize', activeLine: 7, cell: [r, c], dist, path,
      why: `No earlier pop reached (${r},${c}), so distance ${dist} is its best. Recording it as final means later, longer entries for this cell will be skipped.`,
      message: `Finalize (${r},${c}) with path "${path || 'empty'}".` })

    if (r === hole[0] && c === hole[1]) {
      snapshot({ phase: 'done', activeLine: 8, cell: [r, c], dist, path,
        compare: { left: { label: 'Popped cell', value: `(${r},${c})` }, right: { label: 'Hole', value: `(${hole[0]},${hole[1]})` }, op: '=', verdict: 'The hole was popped first, so this route is the shortest.' },
        why: `The loop stops here because the hole (${hole[0]},${hole[1]}) was popped first. Its distance ${dist} is the smallest, and the path "${path}" is the smallest among equal distances.`,
        message: `The hole is reached first with the smallest pair. Route "${path}".` })
      return { input: { maze, ball, hole }, result: path, frames }
    }

    for (const [dr, dc, letter] of MOVES) {
      let nr = r
      let nc = c
      let steps = 0
      let reachedHole = false
      while (nr + dr >= 0 && nr + dr < rows && nc + dc >= 0 && nc + dc < cols && maze[nr + dr][nc + dc] === 0) {
        nr += dr
        nc += dc
        steps += 1
        if (nr === hole[0] && nc === hole[1]) { reachedHole = true; break }
      }
      const roll = { letter, to: [nr, nc], steps }
      const stopWhy = reachedHole
        ? `the ball drops into the hole, so the roll loop breaks there`
        : (nr + dr < 0 || nr + dr >= rows || nc + dc < 0 || nc + dc >= cols)
          ? `the next cell is past the edge of the maze`
          : `the next cell (${nr + dr},${nc + dc}) is a wall`
      snapshot({ phase: 'roll', activeLine: 10, cell: [r, c], dist, path, roll,
        why: steps > 0
          ? `Rolling ${letter} from (${r},${c}) moves the ball ${steps} step(s). It stops at (${nr},${nc}) because ${stopWhy}.`
          : `Rolling ${letter} from (${r},${c}) is blocked at once, because the next cell is a wall or the edge. No route is added in this direction.`,
        compare: { left: { label: 'Steps rolled', value: steps }, right: { label: 'Needed', value: 0 }, op: steps > 0 ? '>' : '=', verdict: steps > 0 ? 'The ball moved, so this route is a new candidate.' : 'The ball did not move, so nothing is pushed.' },
        message: steps > 0
          ? `Roll ${letter}: stop at (${nr},${nc}) after ${steps} step(s).`
          : `Roll ${letter} is blocked at once, so there is no move.` })
      if (steps > 0) {
        heap.push({ dist: dist + steps, path: path + letter, r: nr, c: nc })
        snapshot({ phase: 'push', activeLine: 11, cell: [r, c], dist, path, roll,
          why: `Pushing distance ${dist + steps} = ${dist} + ${steps} with path "${path + letter}" lets the heap decide later whether this route wins. The stop cell (${nr},${nc}) is the new candidate.`,
          message: `Push distance ${dist + steps} and path "${path + letter}".` })
      }
    }
  }

  snapshot({ phase: 'done', activeLine: 12,
    why: 'The loop stops here because the heap is empty. Every reachable stop cell was tried, and the hole was never popped, so no route exists.',
    message: 'No route reaches the hole, so the answer is "impossible".' })
  return { input: { maze, ball, hole }, result: 'impossible', frames }
}

export const code = [
  'FUNCTION findShortestWay(maze, ball, hole)',
  '  heap ← [(0, "", ball)]',
  '  finalized ← empty set',
  '  WHILE heap is not empty',
  '    pop the smallest (dist, path, cell) from heap',
  '    IF cell is in finalized THEN CONTINUE',
  '    ADD cell TO finalized',
  '    IF cell = hole THEN RETURN path',
  '    FOR EACH (dr, dc, letter) IN [u, l, r, d]',
  '      roll from cell in (dr, dc) until a wall or the hole',
  '      IF steps > 0 THEN PUSH (dist + steps, path + letter, stop cell)',
  '  RETURN "impossible"',
]

export const python = `import heapq

def find_shortest_way(maze, ball, hole):
    rows, cols = len(maze), len(maze[0])
    moves = [(-1, 0, 'u'), (0, -1, 'l'), (0, 1, 'r'), (1, 0, 'd')]
    heap = [(0, '', ball[0], ball[1])]
    finalized = set()
    while heap:
        dist, path, r, c = heapq.heappop(heap)
        if (r, c) in finalized:
            continue
        finalized.add((r, c))
        if [r, c] == hole:
            return path
        for dr, dc, letter in moves:
            nr, nc, steps = r, c, 0
            while 0 <= nr + dr < rows and 0 <= nc + dc < cols and maze[nr + dr][nc + dc] == 0:
                nr += dr
                nc += dc
                steps += 1
                if [nr, nc] == hole:
                    break
            if steps > 0:
                heapq.heappush(heap, (dist + steps, path + letter, nr, nc))
    return 'impossible'`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 6, 3: 7, 4: 8, 5: 9, 6: 10, 7: 12, 8: 13, 9: 15, 10: 17, 11: 23, 12: 25 }
