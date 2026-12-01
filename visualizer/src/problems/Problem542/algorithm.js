// Multi-source BFS: every 0 cell starts with distance 0 in one shared queue.
// Each dequeued cell relaxes its four neighbours, so the first time a cell is reached is its nearest zero.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create a distance grid where every cell starts at infinity.' },
  { id: 'init_queue', label: 'Seed zeros', description: 'Set each 0 cell to distance 0 and put it in the queue. These are all BFS sources at once.' },
  { id: 'processing', label: 'Dequeue', description: 'Take the oldest cell from the queue. Its distance is final.' },
  { id: 'update', label: 'Relax neighbour', description: 'A neighbour that is farther than this cell plus one gets distance + 1 and joins the queue.' },
  { id: 'done', label: 'Complete', description: 'The queue is empty, so every distance is the distance to its nearest 0.' },
]

// Visual limit: the grid view shows up to 8 rows and 8 columns.
// Official (verified): 1 <= m, n and 1 <= m * n <= 10^4, with at least one 0. Cells are 0 or 1.
export const VISUAL_LIMIT = 8

export function parseInput(text) {
  let mat
  try {
    mat = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of rows, such as [[0,1],[1,1]].')
  }
  if (!Array.isArray(mat) || mat.length === 0 || !mat.every(Array.isArray)) {
    throw new Error('Input must be a non-empty array of rows.')
  }
  const cols = mat[0].length
  if (cols === 0 || !mat.every(row => row.length === cols)) throw new Error('Every row must have the same non-zero length.')
  if (!mat.every(row => row.every(value => value === 0 || value === 1))) throw new Error('Every cell must be 0 or 1.')
  if (mat.length * cols > 10000) throw new Error('The official limit is m * n <= 10^4.')
  if (!mat.some(row => row.includes(0))) throw new Error('The matrix must contain at least one 0.')
  if (mat.length > VISUAL_LIMIT || cols > VISUAL_LIMIT) throw new Error(`Visual limit: this view shows up to ${VISUAL_LIMIT} rows and ${VISUAL_LIMIT} columns.`)
  return mat
}

export function buildTrace(mat) {
  const frames = []
  const rows = mat.length
  const cols = mat[0].length
  const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity))
  const queue = []
  let processed = 0
  const snapshot = () => dist.map(row => [...row])
  const push = fields => frames.push({ dist: snapshot(), queue: queue.map(cell => [...cell]), processed, ...fields })
  const readable = value => (Number.isFinite(value) ? value : 'infinity')

  push({ phase: 'init', activeLine: 3, currentCell: null, neighbour: null,
    why: `We do this step and repeat it until the queue is empty. The grid is ${rows} by ${cols}, and every cell starts with an unknown distance, shown as infinity.`,
    message: `Create a ${rows} by ${cols} grid of distances, all starting at infinity.` })

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (mat[r][c] === 0) {
        dist[r][c] = 0
        queue.push([r, c])
        push({ phase: 'init_queue', activeLine: 7, currentCell: [r, c], neighbour: null,
          why: `The 0 at (${r}, ${c}) is a source, so its distance is 0. It joins the queue now, and every zero starts its wave at the same time.`,
          message: `Zero at (${r}, ${c}) gets distance 0 and joins the queue.` })
      }
    }
  }

  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  while (queue.length > 0) {
    const [r, c] = queue.shift()
    processed++
    push({ phase: 'processing', activeLine: 9, currentCell: [r, c], neighbour: null,
      why: `Take (${r}, ${c}) from the front. Its distance ${dist[r][c]} is final, because the queue hands out cells in order of distance. ${queue.length} cells are still waiting.`,
      message: `Dequeue (${r}, ${c}) with distance ${dist[r][c]}. Queue now holds ${queue.length} cells.` })

    for (const [dr, dc] of directions) {
      const nr = r + dr
      const nc = c + dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
      if (dist[nr][nc] > dist[r][c] + 1) {
        const previous = dist[nr][nc]
        dist[nr][nc] = dist[r][c] + 1
        queue.push([nr, nc])
        push({ phase: 'update', activeLine: 12, currentCell: [r, c], neighbour: [nr, nc],
          why: `The neighbour (${nr}, ${nc}) is reached through (${r}, ${c}) at distance ${dist[nr][nc]}. That is shorter than its current ${readable(previous)}, so it takes the new value and joins the queue.`,
          compare: { left: { label: 'Current', value: readable(previous) }, right: { label: 'Through this cell', value: dist[nr][nc] }, op: '>', verdict: 'The new route is shorter, so the neighbour is updated.' },
          message: `Neighbour (${nr}, ${nc}) improves to ${dist[nr][nc]} through (${r}, ${c}).` })
      }
    }
  }

  push({ phase: 'done', activeLine: 8, currentCell: null, neighbour: null,
    why: `The loop stops here because the queue is empty. Every cell that could be improved has been reached, so each distance is final.`,
    message: `Queue is empty, so the WHILE loop stops.` })

  const result = snapshot()
  push({ phase: 'done', activeLine: 13, currentCell: null, neighbour: null,
    why: `Return the distance grid. Each of the ${rows * cols} cells now holds its distance to the nearest 0.`,
    message: `Queue empty after ${processed} cells. Every distance is final.` })
  return { input: mat, result, frames }
}

export const code = [
  'FUNCTION updateMatrix(mat)',
  '  rows, cols ← dimensions of mat',
  '  dist ← rows × cols grid filled with ∞',
  '  queue ← empty deque',
  '  FOR EACH cell (r, c) IN mat',
  '    IF mat[r][c] = 0 THEN',
  '      dist[r][c] ← 0 AND ENQUEUE (r, c)',
  '  WHILE queue is not empty',
  '    (r, c) ← DEQUEUE from the front',
  '    FOR EACH neighbour (nr, nc) of (r, c) inside the grid',
  '      IF dist[nr][nc] > dist[r][c] + 1 THEN',
  '        dist[nr][nc] ← dist[r][c] + 1 AND ENQUEUE (nr, nc)',
  '  RETURN dist',
]

export const python = `from collections import deque

def update_matrix(mat):
    rows, cols = len(mat), len(mat[0])
    dist = [[float('inf')] * cols for _ in range(rows)]
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            if mat[r][c] == 0:
                dist[r][c] = 0
                queue.append((r, c))
    while queue:
        r, c = queue.popleft()
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and dist[nr][nc] > dist[r][c] + 1:
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))
    return dist`

// Pseudocode line -> Python line (python line 1 is the import).
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 7, 6: 8, 7: 9, 8: 11, 9: 12, 10: 13, 11: 15, 12: 16, 13: 18 }
