// Track signed counts per row, column and both diagonals. Player 1 adds +1, player 2 adds -1.
// A line is complete when its count reaches +n or -n, so each move is O(1).

export const phases = [
  { id: 'init', label: 'Start', description: 'Create zero counts for every row, column, diagonal and anti-diagonal.' },
  { id: 'mark', label: 'Mark', description: 'Place the player on the cell and update that row and column count.' },
  { id: 'diagonal', label: 'Diagonal', description: 'A cell on the main or anti diagonal also updates that diagonal count.' },
  { id: 'check', label: 'Check', description: 'A count of +n or −n means one player owns a complete line.' },
  { id: 'return', label: 'Return', description: 'No line is complete after this move, so the game has no winner yet.' },
]

// Official constraints (unverified locally: no raw statement is cached for 348):
// n >= 2, moves are on empty cells, player is 1 or 2, and move returns 0 or the winning player.
// VISUAL LIMIT (not an official rule): boards up to 8 x 8 and at most 64 moves are drawn.
export const VISUAL_MAX_N = 8

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as {"n": 3, "moves": [[0, 0, 1], [1, 0, 2]]}.')
  }
  if (!parsed || !Number.isInteger(parsed.n) || parsed.n < 2) throw new Error('"n" must be an integer of at least 2.')
  if (!Array.isArray(parsed.moves)) throw new Error('"moves" must be an array of [row, col, player].')
  const seen = new Set()
  for (const move of parsed.moves) {
    if (!Array.isArray(move) || move.length !== 3 || !move.every(Number.isInteger)) {
      throw new Error('Use n and moves as [row, col, player].')
    }
    const [row, col, player] = move
    if (row < 0 || col < 0 || row >= parsed.n || col >= parsed.n) throw new Error(`Move [${row}, ${col}] is outside the ${parsed.n} x ${parsed.n} board.`)
    if (player !== 1 && player !== 2) throw new Error('Player must be 1 or 2.')
    const key = `${row},${col}`
    if (seen.has(key)) throw new Error(`Cell [${row}, ${col}] is already taken.`)
    seen.add(key)
  }
  if (parsed.n > VISUAL_MAX_N || parsed.moves.length > 64) {
    throw new Error(`Visual limit: this diagram draws boards up to ${VISUAL_MAX_N} x ${VISUAL_MAX_N} with at most 64 moves.`)
  }
  return { n: parsed.n, moves: parsed.moves.map(move => [...move]) }
}

export function buildTrace({ n, moves }) {
  const frames = []
  const results = []
  const board = Array.from({ length: n }, () => Array(n).fill(0))
  const rows = Array(n).fill(0)
  const cols = Array(n).fill(0)
  let diag = 0
  let anti = 0

  const snapshot = (fields) => ({
    n, board: board.map(r => [...r]), rows: [...rows], cols: [...cols], diag, anti,
    results: [...results], active: null, player: null, winner: null, ...fields,
  })

  frames.push(snapshot({ phase: 'init', activeLine: 3, why: `We keep one counter for each of the ${n} rows, ${n} columns, and the two diagonals, all starting at zero. A full line reaches +${n} or -${n}.`, compare: null, message: `Track ${n} rows, ${n} columns, and both diagonals with signed counts.` }))

  for (const [row, col, player] of moves) {
    const delta = player === 1 ? 1 : -1
    board[row][col] = player
    rows[row] += delta
    cols[col] += delta
    frames.push(snapshot({ phase: 'mark', activeLine: 6, why: `Player ${player} marks (${row}, ${col}). The row and column counters move by ${delta > 0 ? '+1' : '-1'}, so the counts keep a signed total for each player.`, compare: null, active: [row, col], player,
      message: `Player ${player} marks (${row}, ${col}): row ${row} count ${rows[row]}, column ${col} count ${cols[col]}.` }))
    if (row === col) {
      diag += delta
      frames.push(snapshot({ phase: 'diagonal', activeLine: 7, why: `(${row}, ${col}) lies on the main diagonal, where row equals column. The diagonal counter moves by ${delta > 0 ? '+1' : '-1'}.`, compare: null, active: [row, col], player,
        message: `(${row}, ${col}) is on the main diagonal: count ${diag}.` }))
    }
    if (row + col === n - 1) {
      anti += delta
      frames.push(snapshot({ phase: 'diagonal', activeLine: 8, why: `(${row}, ${col}) lies on the anti-diagonal, where row + column equals ${n - 1}. The anti-diagonal counter moves by ${delta > 0 ? '+1' : '-1'}.`, compare: null, active: [row, col], player,
        message: `(${row}, ${col}) is on the anti-diagonal: count ${anti}.` }))
    }
    const complete = Math.abs(rows[row]) === n || Math.abs(cols[col]) === n
      || (row === col && Math.abs(diag) === n) || (row + col === n - 1 && Math.abs(anti) === n)
    const winner = complete ? player : 0
    results.push(winner)
    frames.push(snapshot({ phase: 'check', activeLine: 9, why: `We check the lines through (${row}, ${col}). A line wins when its count reaches ${n} or -${n}. The largest row or column count here is ${Math.max(Math.abs(rows[row]), Math.abs(cols[col]))}.`, compare: { left: { label: 'Largest row or column count', value: Math.max(Math.abs(rows[row]), Math.abs(cols[col])) }, right: { label: 'Board size', value: n }, op: Math.max(Math.abs(rows[row]), Math.abs(cols[col])) === n ? '=' : '<', verdict: complete ? 'A line through this cell is complete, so the mover wins.' : 'No row or column is complete here.' }, active: [row, col], player, winner,
      message: winner ? `A line through (${row}, ${col}) reached ${n}: player ${player} wins.` : 'No line through this cell is complete.' }))
    if (!complete) {
      frames.push(snapshot({ phase: 'return', activeLine: 10, active: [row, col], why: `The function returns here because no line through (${row}, ${col}) is complete. The game goes on, so this move answers 0.`, compare: null, player, winner: 0,
        message: 'Return 0: no winner after this move.' }))
    } else {
      frames[frames.length - 1].message += ` Return ${player}.`
    }
  }

  if (moves.length === 0) frames.push(snapshot({ phase: 'return', activeLine: 10, why: 'The function returns with no winner, because no move has been made yet.', compare: null, message: 'No moves yet.' }))
  return { input: { n, moves }, result: results, frames }
}

export const code = [
  'CLASS TicTacToe',
  '  FUNCTION init(n)',
  '    rows ← zeros(n); cols ← zeros(n); diag ← 0; anti ← 0',
  '  FUNCTION move(row, col, player)',
  '    delta ← +1 if player = 1 else −1',
  '    rows[row] += delta; cols[col] += delta',
  '    IF row = col THEN diag += delta',
  '    IF row + col = n − 1 THEN anti += delta',
  '    IF |rows[row]| = n OR |cols[col]| = n OR (row = col AND |diag| = n) OR (row + col = n − 1 AND |anti| = n) THEN RETURN player',
  '    RETURN 0',
]

export const python = `class TicTacToe:
    def __init__(self, n: int):
        self.n = n
        self.rows = [0] * n
        self.cols = [0] * n
        self.diag = 0
        self.anti = 0

    def move(self, row: int, col: int, player: int) -> int:
        delta = 1 if player == 1 else -1
        self.rows[row] += delta
        self.cols[col] += delta
        if row == col:
            self.diag += delta
        if row + col == self.n - 1:
            self.anti += delta
        if (abs(self.rows[row]) == self.n or abs(self.cols[col]) == self.n
                or (row == col and abs(self.diag) == self.n)
                or (row + col == self.n - 1 and abs(self.anti) == self.n)):
            return player
        return 0

def solve(n, moves):
    game = TicTacToe(n)
    return [game.move(r, c, p) for r, c, p in moves]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 9, 5: 10, 6: 11, 7: 13, 8: 15, 9: 17, 10: 20 }
