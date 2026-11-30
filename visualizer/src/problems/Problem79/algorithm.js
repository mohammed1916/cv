// Depth-first search from every start cell. A cell is marked while it is on the current path
// and unmarked when that branch fails, so other branches can use it again.
export const phases = [
  { id: 'init', label: 'Start', description: 'Search from each grid cell in turn. The current path starts empty.' },
  { id: 'start_cell', label: 'Start cell', description: 'Begin a search at this cell, which must match the first letter.' },
  { id: 'check', label: 'Check cell', description: 'Reject the cell if it is outside the grid, already on the path, or has the wrong letter.' },
  { id: 'choose', label: 'Extend path', description: 'The cell matches the next letter, so mark it as used and try its neighbours.' },
  { id: 'success', label: 'Whole word', description: 'The last letter matched, so the word is found along the current path.' },
  { id: 'backtrack', label: 'Backtrack', description: 'No neighbour continued the word. Unmark this cell so another path can use it.' },
  { id: 'not_found', label: 'Not found', description: 'Every start cell failed, so the word cannot be formed.' },
  { id: 'done', label: 'Complete', description: 'Return whether a path spelling the word exists.' },
]

// Official constraints: 1 <= m, n <= 6, 1 <= word.length <= 15, letters only.
// Visual limit: boards up to 5 x 5 and words up to 12 letters, and at most 20000 steps.
export const MAX_VISUAL_SIDE = 5
export const MAX_VISUAL_WORD = 12
export const MAX_FRAMES = 20000

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON such as {"board":[["A","B"],["C","D"]],"word":"AB"}.')
  }
  const board = data?.board
  const word = data?.word
  if (!Array.isArray(board) || board.length === 0) throw new Error('board must be a non-empty array of rows.')
  if (board.length > 6) throw new Error('The problem allows at most 6 rows.')
  const width = Array.isArray(board[0]) ? board[0].length : 0
  if (width === 0 || width > 6) throw new Error('The problem allows 1 to 6 columns.')
  for (const row of board) {
    if (!Array.isArray(row) || row.length !== width) throw new Error('All rows must have the same width.')
    for (const cell of row) if (typeof cell !== 'string' || !/^[A-Za-z]$/.test(cell)) throw new Error('Board cells must be single English letters.')
  }
  if (typeof word !== 'string' || word.length < 1) throw new Error('word must be a non-empty string.')
  if (!/^[A-Za-z]+$/.test(word)) throw new Error('word may contain only English letters.')
  if (word.length > 15) throw new Error('The problem allows words of at most 15 letters.')
  if (board.length > MAX_VISUAL_SIDE || width > MAX_VISUAL_SIDE) throw new Error(`Visual limit: the board may be at most ${MAX_VISUAL_SIDE} x ${MAX_VISUAL_SIDE}.`)
  if (word.length > MAX_VISUAL_WORD) throw new Error(`Visual limit: the word may have at most ${MAX_VISUAL_WORD} letters.`)
  return { board: board.map(row => [...row]), word }
}

const DIRECTIONS = [[-1, 0], [1, 0], [0, -1], [0, 1]]

export function buildTrace({ board, word }) {
  const rows = board.length
  const cols = board[0].length
  const frames = []
  const used = Array.from({ length: rows }, () => Array(cols).fill(false))
  const path = [] // [r, c] pairs of the cells currently marked
  let outcome = null
  let startCell = null
  let attempts = 0

  const push = fields => {
    if (frames.length >= MAX_FRAMES) throw new Error('Visual limit: this search has too many steps to show.')
    frames.push({
      word,
      startCell,
      attempts,
      cell: null,
      matched: 0,
      why: '',
      compare: null,
      ...fields,
      path: path.map(([r, c]) => [r, c, board[r][c]]),
      found: outcome,
    })
  }

  push({ phase: 'init', activeLine: 2, message: `Start a search for "${word}" from each cell in turn.`,
    why: 'The search tries every cell as a possible first letter of the word.' })

  // Returns true when the word is found from (r, c) matching word[i].
  function dfs(r, c, i) {
    const outside = r < 0 || r >= rows || c < 0 || c >= cols
    const wrong = !outside && board[r][c] !== word[i]
    const seen = !outside && used[r][c]
    if (outside || wrong || seen) {
      const reason = outside ? 'outside the grid' : seen ? 'already on the path' : `letter ${board[r][c]} is not ${word[i]}`
      const compare = outside ? null : { left: { label: `Letter at (${r}, ${c})`, value: board[r][c] }, right: { label: `word[${i}]`, value: word[i] }, op: '≠', verdict: 'Rejected.' }
      push({ phase: 'check', activeLine: 6, cell: [r, c], matched: i,
        message: `Cell (${r}, ${c}) rejected: ${reason}.`,
        why: 'A cell is rejected when it is off the grid, already used on this path, or has the wrong letter.',
        compare })
      return false
    }
    push({ phase: 'check', activeLine: 6, cell: [r, c], matched: i,
      message: `Cell (${r}, ${c}) holds '${board[r][c]}', which matches word[${i}].`,
      why: `The cell is inside the grid and unused, and its letter '${board[r][c]}' must equal word[${i}] = '${word[i]}' for the path to continue.`,
      compare: { left: { label: `Letter at (${r}, ${c})`, value: board[r][c] }, right: { label: `word[${i}]`, value: word[i] }, op: '=', verdict: 'Matches, so keep going.' } })
    if (i === word.length - 1) {
      push({ phase: 'success', activeLine: 7, cell: [r, c], matched: i + 1,
        message: `Matched all ${word.length} letters of "${word}".`,
        why: 'The last letter matched, so the current path spells the whole word.' })
      return true
    }
    used[r][c] = true
    path.push([r, c])
    push({ phase: 'choose', activeLine: 8, cell: [r, c], matched: i + 1,
      message: `Mark (${r}, ${c}) and look for word[${i + 1}] = '${word[i + 1]}' next to it.`,
      why: `Cell (${r}, ${c}) is marked so the next letter '${word[i + 1]}' cannot reuse it while its neighbours are searched.` })
    for (const [dr, dc] of DIRECTIONS) {
      if (dfs(r + dr, c + dc, i + 1)) return true
    }
    used[r][c] = false
    path.pop()
    push({ phase: 'backtrack', activeLine: 11, cell: [r, c], matched: i,
      message: `No neighbour continues the word. Unmark (${r}, ${c}).`,
      why: `None of the neighbours of (${r}, ${c}) continued the word with '${word[i + 1]}', so (${r}, ${c}) is unmarked for other paths.` })
    return false
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      startCell = [r, c]
      attempts += 1
      push({ phase: 'start_cell', activeLine: 3, cell: [r, c], matched: 0,
        message: `Try a search starting at (${r}, ${c}).`,
        why: `Cell (${r}, ${c}) is the next untried start, so its letter '${board[r][c]}' is compared with word[0] = '${word[0]}'.` })
      if (dfs(r, c, 0)) {
        outcome = true
        push({ phase: 'done', activeLine: 3, cell: [r, c], matched: word.length,
          message: `The word exists in the board. Return true.`,
          why: 'A start cell produced a full match, so the answer is true.' })
        return { input: { board, word }, result: true, frames }
      }
    }
  }

  outcome = false
  startCell = null
  push({ phase: 'not_found', activeLine: 4, matched: 0, message: 'No start cell works. The word cannot be formed.',
    why: 'Every start cell failed, so no path spells the word.' })
  push({ phase: 'done', activeLine: 4, matched: 0, message: 'Return false.',
    why: 'With no matching path found, the answer is false.' })
  return { input: { board, word }, result: false, frames }
}

export const code = [
  'FUNCTION exist(board, word)',
  '  FOR EACH start cell (r, c) IN board',
  '    IF dfs(r, c, 0) THEN RETURN true',
  '  RETURN false',
  'FUNCTION dfs(r, c, i)',
  '  IF (r, c) is outside, OR board[r][c] ≠ word[i], OR (r, c) is on the path THEN RETURN false',
  '  IF i = length(word) − 1 THEN RETURN true',
  '  mark (r, c) as on the path',
  '  FOR EACH neighbour (nr, nc) of (r, c)',
  '    IF dfs(nr, nc, i + 1) THEN RETURN true',
  '  unmark (r, c)',
  '  RETURN false',
]

export const python = `def exist(board, word):
    rows, cols = len(board), len(board[0])
    used = [[False] * cols for _ in range(rows)]
    def dfs(r, c, i):
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[i] or used[r][c]:
            return False
        if i == len(word) - 1:
            return True
        used[r][c] = True
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            if dfs(r + dr, c + dc, i + 1):
                return True
        used[r][c] = False
        return False
    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False`

// Pseudocode line -> Python line (Python numbering counted from the string above).
export const pythonLineMap = { 1: 1, 2: 15, 3: 17, 4: 19, 5: 4, 6: 5, 7: 7, 8: 9, 9: 10, 10: 11, 11: 13, 12: 14 }
