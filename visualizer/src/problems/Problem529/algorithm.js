// Reveal from a click. A mine becomes X and the game stops. An empty cell (E) with no adjacent
// mines becomes B and spreads to its unrevealed neighbours (breadth-first). An empty cell with
// adjacent mines shows that count as a digit and stops spreading.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the board and the clicked cell.' },
  { id: 'mine_hit', label: 'Mine hit', description: 'The clicked cell is a mine, so it becomes X and nothing else changes.' },
  { id: 'start_bfs', label: 'Start reveal', description: 'Mark the clicked cell as revealed and put it in the queue.' },
  { id: 'process_cell', label: 'Next cell', description: 'Take the next cell from the front of the queue.' },
  { id: 'count_mines', label: 'Count mines', description: 'Count the mines among the eight neighbours of this cell.' },
  { id: 'number_cell', label: 'Number cell', description: 'A cell with adjacent mines shows the count and does not spread.' },
  { id: 'blank_cell', label: 'Blank cell', description: 'A cell with no adjacent mines becomes B and spreads to its unrevealed neighbours.' },
  { id: 'add_to_queue', label: 'Queue neighbour', description: 'Reveal an unrevealed empty neighbour and queue it for processing.' },
  { id: 'done', label: 'Complete', description: 'The queue is empty; return the board.' },
]

// Official constraints: 1 <= m, n <= 50; cells are M or E; click is inside the board.
// The visual cap of 12 rows and 12 columns is a visual limit.
export const VISUAL_LIMIT = 12

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON like {"board":[["E","M"],["E","E"]],"click":[0,1]}.')
  }
  const { board, click } = parsed ?? {}
  if (!Array.isArray(board) || board.length === 0) throw new Error('board must be a non-empty 2D array.')
  const width = Array.isArray(board[0]) ? board[0].length : 0
  if (width === 0 || !board.every(row => Array.isArray(row) && row.length === width)) throw new Error('board rows must be non-empty and equal in length.')
  if (!board.every(row => row.every(cell => cell === 'M' || cell === 'E'))) throw new Error('board cells must be "M" (mine) or "E" (empty).')
  if (board.length > 50 || width > 50) throw new Error('board may be at most 50 by 50.')
  if (!Array.isArray(click) || click.length !== 2 || !click.every(Number.isInteger)) throw new Error('click must be [row, col].')
  const [r, c] = click
  if (r < 0 || r >= board.length || c < 0 || c >= width) throw new Error('click is outside the board.')
  if (board.length > VISUAL_LIMIT || width > VISUAL_LIMIT) throw new Error(`Visual limit: use at most ${VISUAL_LIMIT} by ${VISUAL_LIMIT} so each step stays readable.`)
  return { board: board.map(row => [...row]), click: [r, c] }
}

const copyBoard = board => board.map(row => [...row])

function neighbours(board, row, col) {
  const cells = []
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue
      const nr = row + dr
      const nc = col + dc
      if (nr >= 0 && nr < board.length && nc >= 0 && nc < board[0].length) cells.push([nr, nc])
    }
  }
  return cells
}

export function buildTrace({ board: start, click }) {
  const frames = []
  const board = copyBoard(start)
  const queue = []
  const [r0, c0] = click

  const push = fields => frames.push({
    board: copyBoard(board), click, cell: null, mines: null, queue: queue.map(cell => [...cell]), activeLine: 1, ...fields,
  })

  push({ phase: 'init', activeLine: 1, why: `The clicked cell (${r0}, ${c0}) decides the whole reveal. First we check whether it is a mine, because a mine ends the game at once.`, message: `Click (${r0}, ${c0}) on a ${board.length} by ${board[0].length} board.` })

  if (board[r0][c0] === 'M') {
    board[r0][c0] = 'X'
    push({ phase: 'mine_hit', cell: [r0, c0], activeLine: 2, why: `The clicked cell is M, a mine. The rule is to mark it X and stop, so no other cell is revealed.`, message: 'A mine was clicked: the cell becomes X and the game ends.' })
    push({ phase: 'done', activeLine: 10, why: `The game stops here because the clicked cell was a mine. The board has only this X.`, message: 'Done. The mine is marked X.' })
    return { input: { board: start, click }, result: copyBoard(board), frames }
  }

  board[r0][c0] = 'B'
  queue.push([r0, c0])
  push({ phase: 'start_bfs', cell: [r0, c0], activeLine: 3, why: `The clicked cell is empty, so it is revealed as B. It goes in the queue, the list of cells still to check.`, message: `Reveal (${r0}, ${c0}) and queue it.` })

  while (queue.length > 0) {
    const [row, col] = queue.shift()
    push({ phase: 'process_cell', cell: [row, col], activeLine: 4, why: `The loop runs while the queue has cells. (${row}, ${col}) is at the front, so it is checked next.`, message: `Take (${row}, ${col}) from the front of the queue.` })

    const mines = neighbours(board, row, col).filter(([nr, nc]) => board[nr][nc] === 'M').length
    push({ phase: 'count_mines', cell: [row, col], mines, activeLine: 5, compare: { left: { label: 'Adjacent mines', value: mines }, right: { label: 'Threshold', value: 0 }, op: mines > 0 ? '>' : '=', verdict: mines > 0 ? 'It shows a number and does not spread.' : 'No mines are touching it, so it spreads.' }, why: `Counting the eight neighbours of (${row}, ${col}) finds ${mines} mine${mines === 1 ? '' : 's'}. That number decides whether the cell spreads.`, message: `(${row}, ${col}) has ${mines} adjacent mine${mines === 1 ? '' : 's'}.` })

    if (mines > 0) {
      board[row][col] = String(mines)
      push({ phase: 'number_cell', cell: [row, col], mines, activeLine: 6, why: `Because ${mines} is more than zero, (${row}, ${col}) shows the digit and does not add its neighbours to the queue.`, message: `Show ${mines} at (${row}, ${col}); it does not spread.` })
      continue
    }

    board[row][col] = 'B'
    push({ phase: 'blank_cell', cell: [row, col], mines: 0, activeLine: 8, why: `There are no adjacent mines, so (${row}, ${col}) is a blank cell. It must spread to its unrevealed empty neighbours.`, message: `(${row}, ${col}) is blank: it becomes B and spreads.` })
    for (const [nr, nc] of neighbours(board, row, col)) {
      if (board[nr][nc] !== 'E') continue
      board[nr][nc] = 'B'
      queue.push([nr, nc])
      push({ phase: 'add_to_queue', cell: [nr, nc], activeLine: 9, why: `Neighbour (${nr}, ${nc}) is still E, so it is unrevealed. It becomes B and joins the back of the queue to be checked later.`, message: `Reveal and queue neighbour (${nr}, ${nc}).` })
    }
  }

  push({ phase: 'done', activeLine: 10, why: `The loop stops here because the queue is empty. Every blank cell that can be reached has been checked, so the reveal is complete.`, message: 'Done. The queue is empty and the board is revealed.' })
  return { input: { board: start, click }, result: copyBoard(board), frames }
}

export const code = [
  'FUNCTION updateBoard(board, click)',
  '  IF board[click] is a mine THEN set it to X and RETURN board',
  '  mark click as revealed (B); queue ← [click]',
  '  WHILE queue is not empty',
  '    take (r, c) from the front of queue; mines ← adjacent mines of (r, c)',
  '    IF mines > 0 THEN board[r][c] ← digit(mines)',
  '    ELSE',
  '      board[r][c] ← B',
  '      FOR EACH unrevealed E neighbour: mark it B and enqueue it',
  '  RETURN board',
]

export const python = `from collections import deque
def update_board(board, click):
    rows, cols = len(board), len(board[0])
    r, c = click
    if board[r][c] == 'M':
        board[r][c] = 'X'
        return board
    def neighbours(row, col):
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                nr, nc = row + dr, col + dc
                if (dr or dc) and 0 <= nr < rows and 0 <= nc < cols:
                    yield nr, nc
    queue = deque([(r, c)])
    board[r][c] = 'B'
    while queue:
        row, col = queue.popleft()
        mines = sum(board[nr][nc] == 'M' for nr, nc in neighbours(row, col))
        if mines:
            board[row][col] = str(mines)
            continue
        board[row][col] = 'B'
        for nr, nc in neighbours(row, col):
            if board[nr][nc] == 'E':
                board[nr][nc] = 'B'
                queue.append((nr, nc))
    return board`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 5, 3: 15, 4: 16, 5: 18, 6: 20, 7: 21, 8: 22, 9: 25, 10: 27 }
