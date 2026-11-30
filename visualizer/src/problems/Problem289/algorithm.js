// One Game of Life generation. Every cell's next state is decided from the ORIGINAL board, so the
// visual keeps a separate next-generation grid. The in-place encoding from the follow-up is not shown.
// Input text: a grid of rows of 0 (dead) and 1 (live), or [grid].
// Official constraints (verified against the cached statement): 1 <= rows, columns <= 25; cells are 0 or 1.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty next-generation grid; the board is not changed yet.' },
  { id: 'count', label: 'Count neighbours', description: 'Count the live cells among the eight neighbours in the original board.' },
  { id: 'decide', label: 'Decide next state', description: 'Apply the four rules to this cell and write the result into the next grid.' },
  { id: 'copy', label: 'Copy generation', description: 'Replace the board with the completed next-generation grid.' },
  { id: 'done', label: 'Complete', description: 'The board now shows the next generation.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON: a grid of rows, or [grid].')
  }
  const rows = Array.isArray(parsed) && Array.isArray(parsed[0]) && Array.isArray(parsed[0][0]) ? parsed[0] : parsed
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 25 || !rows.every(Array.isArray)) {
    throw new Error('The board must have between 1 and 25 rows.')
  }
  const width = rows[0].length
  if (width < 1 || width > 25 || !rows.every(row => row.length === width)) {
    throw new Error('Every row must have the same length, between 1 and 25.')
  }
  if (!rows.every(row => row.every(value => value === 0 || value === 1))) throw new Error('Cells must be 0 (dead) or 1 (live).')
  return rows.map(row => [...row])
}

const NEIGHBOUR_STEPS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]

export function buildTrace(board) {
  const rowsCount = board.length
  const colsCount = board[0].length
  const next = board.map(row => row.map(() => 0))
  const frames = []
  let current = null
  let neighbours = []
  let live = null
  let decided = null
  const emit = (phase, activeLine, message, why = null, compare = null) => frames.push({
    phase,
    activeLine,
    message,
    why,
    compare,
    board: board.map(row => [...row]),
    next: next.map(row => [...row]),
    current: current ? [...current] : null,
    neighbours: neighbours.map(cell => [...cell]),
    live,
    decided,
  })

  emit('init', 2, `A ${rowsCount} × ${colsCount} board. The next generation starts all dead.`,
    `We do this step and repeat it until every cell has been decided. Each cell is read from the untouched board, so the next generation starts as an all-dead ${rowsCount} × ${colsCount} grid and nothing on the board changes yet.`)
  for (let r = 0; r < rowsCount; r += 1) {
    for (let c = 0; c < colsCount; c += 1) {
      current = [r, c]
      neighbours = NEIGHBOUR_STEPS
        .map(([dr, dc]) => [r + dr, c + dc])
        .filter(([nr, nc]) => nr >= 0 && nc >= 0 && nr < rowsCount && nc < colsCount)
      live = neighbours.reduce((sum, [nr, nc]) => sum + board[nr][nc], 0)
      decided = null
      emit('count', 4, `(${r}, ${c}) has ${live} live neighbour${live === 1 ? '' : 's'}.`,
        `Cell (${r}, ${c}) looks at its ${neighbours.length} in-bounds neighbours on the board. ${live === 0 ? 'None are live, so the count is 0.' : `${live} of them ${live === 1 ? 'is' : 'are'} live, so the count is ${live}.`}`)

      const alive = board[r][c] === 1
      let activeLine
      let value
      if (alive && (live === 2 || live === 3)) {
        activeLine = 5
        value = 1
      } else if (!alive && live === 3) {
        activeLine = 6
        value = 1
      } else {
        activeLine = 7
        value = 0
      }
      next[r][c] = value
      decided = value
      const rule = activeLine === 5 ? 'a live cell with 2 or 3 neighbours lives'
        : activeLine === 6 ? 'a dead cell with 3 neighbours becomes live' : 'otherwise the cell is dead'
      const compare = alive
        ? { left: { label: 'Live neighbours', value: live }, right: { label: 'Survival minimum', value: 2 }, op: live < 2 ? '<' : '>=',
          verdict: live < 2 ? 'Too few neighbours, so it dies.' : live <= 3 ? 'Two or three neighbours, so it survives.' : 'Too many neighbours, so it dies.' }
        : { left: { label: 'Live neighbours', value: live }, right: { label: 'Birth count', value: 3 }, op: live === 3 ? '=' : '≠',
          verdict: live === 3 ? 'Exactly three, so the cell is born.' : 'Not three, so it stays dead.' }
      emit('decide', activeLine, `${alive ? 'Live' : 'Dead'} cell (${r}, ${c}): ${rule}, so it is ${value ? 'live' : 'dead'} next.`,
        `${alive ? 'This cell is live' : 'This cell is dead'} and has ${live} live neighbour${live === 1 ? '' : 's'}, so ${rule}. Its next state is ${value ? 'live' : 'dead'}.`, compare)
    }
  }
  current = null
  neighbours = []
  live = null
  decided = null
  emit('copy', 8, 'Copy the next-generation grid over the board.',
    `Every cell has now been decided from the original board, so the next-generation grid is complete and can replace the board.`)
  const result = next.map(row => [...row])
  emit('done', 9, `Generation complete: ${result.flat().filter(cell => cell === 1).length} live cells.`,
    `The loop stops here because every cell in the ${rowsCount} × ${colsCount} board has been decided. The board now shows the next generation with ${result.flat().filter(cell => cell === 1).length} live cells.`)
  return { input: board, result, frames }
}

export const code = [
  'FUNCTION gameOfLife(board)',
  '  next ← grid of zeros with the same size',
  '  FOR EACH row, col IN board',
  '    live ← count live neighbours of (row, col) in board',
  '    IF cell is live AND live is 2 or 3 THEN next[row][col] ← 1',
  '    ELSE IF cell is dead AND live is 3 THEN next[row][col] ← 1',
  '    ELSE next[row][col] ← 0',
  '  copy next INTO board',
  '  RETURN board',
]

export const python = `def game_of_life(board):
    rows, cols = len(board), len(board[0])
    nxt = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            live = 0
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    if (dr or dc) and 0 <= r + dr < rows and 0 <= c + dc < cols:
                        live += board[r + dr][c + dc]
            if board[r][c] == 1 and live in (2, 3):
                nxt[r][c] = 1
            elif board[r][c] == 0 and live == 3:
                nxt[r][c] = 1
            else:
                nxt[r][c] = 0
    for r in range(rows):
        board[r][:] = nxt[r]
    return board`

// Pseudocode line -> Python line (1-based), for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 3, 3: 5, 4: 10, 5: 11, 6: 13, 7: 16, 8: 18, 9: 19 }
