// Zuma: insert one ball from the hand into a gap of the row, collapse every run of three or
// more (repeatedly, since neighbours can join), then continue with the remaining hand.
// solve(row, balls) = fewest insertions that clear the row, or -1 when it cannot be cleared.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the board and sort the hand so equal colors sit together.' },
  { id: 'state', label: 'Enter state', description: 'solve(row, balls): find the fewest shots that clear this row with these balls.' },
  { id: 'base', label: 'Base case', description: 'An empty row needs no more shots. An empty hand cannot clear a non-empty row.' },
  { id: 'memo', label: 'Memo hit', description: 'This row and hand were already solved, so reuse the stored count.' },
  { id: 'choose', label: 'Try insertion', description: 'Insert one ball of a color from the hand into one gap of the row.' },
  { id: 'collapse', label: 'Collapse', description: 'Remove each run of three or more. Balls on either side may join into a new run.' },
  { id: 'record', label: 'Record result', description: 'The rest of the game costs the child count, so this insertion costs one more shot.' },
  { id: 'store', label: 'Store state', description: 'Save the best count for this row and hand.' },
  { id: 'done', label: 'Done', description: 'Return the fewest shots, or -1 when the board cannot be cleared.' },
]

// Official constraints: 1 <= board.length <= 16, 1 <= hand.length <= 5, balls are R, Y, B, G or W,
// and the starting board has no run of three or more balls of one color.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON object such as {"board":"RRBB","hand":"Y"}.')
  }
  const board = data?.board
  const hand = data?.hand
  if (typeof board !== 'string' || typeof hand !== 'string') throw new Error('board and hand must be strings.')
  if (board.length < 1 || board.length > 16) throw new Error('board must have between 1 and 16 balls.')
  if (hand.length < 1 || hand.length > 5) throw new Error('hand must have between 1 and 5 balls.')
  if (!/^[RYBGW]+$/.test(board) || !/^[RYBGW]+$/.test(hand)) throw new Error('Balls must be R, Y, B, G or W.')
  if (findRun(board)) throw new Error('The starting board must not already contain three or more consecutive balls of one color.')
  return { board, hand }
}

// First run of three or more equal balls, as [start, end) offsets, or null.
function findRun(row) {
  let start = 0
  while (start < row.length) {
    let end = start
    while (end < row.length && row[end] === row[start]) end++
    if (end - start >= 3) return { start, end }
    start = end
  }
  return null
}

const sortBalls = balls => [...balls].sort().join('')
const distinctColors = balls => [...new Set(balls)].sort()

// VISUAL LIMIT (not a solver limit): the full search can expand hundreds of thousands of
// states on large boards, which is too many steps to browse. Larger inputs stop with this error.
export const TRACE_FRAME_BUDGET = 60000

export function buildTrace({ board, hand }) {
  const frames = []
  const memo = new Map()
  const path = []
  const sortedHand = sortBalls(hand)

  const push = fields => {
    if (frames.length >= TRACE_FRAME_BUDGET) {
      throw new Error(`VISUAL LIMIT: this input needs more than ${TRACE_FRAME_BUDGET} steps to show. Try a shorter board or a smaller hand.`)
    }
    frames.push({
      row: board, balls: sortedHand, position: null, color: null, removed: null,
      best: null, value: null, done: false,
      ...fields,
      path: path.map(move => ({ ...move })),
      memoSize: memo.size,
    })
  }

  // Repeatedly remove the first run of three or more, one frame per removal.
  function collapse(row, balls, position, color) {
    let current = row
    let run = findRun(current)
    while (run) {
      push({ phase: 'collapse', activeLine: 10, row: current, balls, position, color, removed: run,
        message: `Run "${current.slice(run.start, run.end)}" has ${run.end - run.start} balls: remove it.` })
      current = current.slice(0, run.start) + current.slice(run.end)
      run = findRun(current)
    }
    return current
  }

  function solve(row, balls) {
    push({ phase: 'state', activeLine: 3, row, balls,
      message: `solve("${row}", "${balls}"): fewest insertions that clear this row.` })

    if (row === '') {
      push({ phase: 'base', activeLine: 4, row, balls, value: 0, message: 'The row is empty: no more shots needed (0).' })
      return 0
    }
    if (balls === '') {
      push({ phase: 'base', activeLine: 5, row, balls, value: -1,
        message: 'The hand is empty but the row still has balls: this state cannot be cleared (-1).' })
      return -1
    }

    const key = `${row}|${balls}`
    if (memo.has(key)) {
      const cached = memo.get(key)
      push({ phase: 'memo', activeLine: 6, row, balls, value: cached,
        message: `Already solved "${row}" with hand "${balls}": ${cached}.` })
      return cached
    }

    let best = Infinity
    for (let position = 0; position <= row.length; position++) {
      for (const color of distinctColors(balls)) {
        const inserted = row.slice(0, position) + color + row.slice(position)
        push({ phase: 'choose', activeLine: 9, row: inserted, balls, position, color, best: best === Infinity ? null : best,
          message: `Insert ${color} into gap ${position}: "${inserted}".` })
        const after = collapse(inserted, balls, position, color)
        const rest = balls.replace(color, '')
        path.push({ position, color })
        const child = solve(after, rest)
        path.pop()
        if (child !== -1) best = Math.min(best, child + 1)
        push({ phase: 'record', activeLine: 12, row: after, balls: rest, position, color, value: child,
          best: best === Infinity ? null : best,
          message: child === -1
            ? `"${after}" cannot be cleared after this insertion.`
            : `"${after}" needs ${child} more, so this insertion costs ${child + 1}. Best so far ${best}.` })
      }
    }

    const result = best === Infinity ? -1 : best
    memo.set(key, result)
    push({ phase: 'store', activeLine: 13, row, balls, value: result, best: result,
      message: `Store ${result} for "${row}" with hand "${balls}".` })
    return result
  }

  push({ phase: 'init', activeLine: 1, row: board, balls: sortedHand,
    message: `Start with board "${board}" and hand "${sortedHand}" (sorted).` })
  const result = solve(board, sortedHand)
  push({ phase: 'done', activeLine: 15, row: board, balls: sortedHand, value: result, best: result, done: true,
    message: result === -1 ? 'No sequence of insertions clears the board: return -1.' : `Fewest shots: ${result}.` })

  return { input: { board, hand }, result, frames }
}

export const code = [
  'FUNCTION fewestShots(board, hand)',
  '  memo ← empty table keyed by (row, balls)',
  '  FUNCTION solve(row, balls)',
  '    IF row is empty THEN RETURN 0',
  '    IF balls is empty THEN RETURN -1',
  '    IF (row, balls) IS IN memo THEN RETURN memo[(row, balls)]',
  '    best ← infinity',
  '    FOR EACH gap p FROM 0 TO length(row)',
  '      FOR EACH distinct color c IN balls',
  '        after ← collapse(row with c inserted at p)',
  '        r ← solve(after, balls with one c removed)',
  '        IF r ≠ -1 THEN best ← min(best, r + 1)',
  '    memo[(row, balls)] ← best, or -1 if best is infinity',
  '    RETURN memo[(row, balls)]',
  '  RETURN solve(board, sorted(hand))',
]

export const python = `def fewest_shots(board, hand):
    def collapse(row):
        while True:
            removed = False
            start = 0
            while start < len(row):
                end = start
                while end < len(row) and row[end] == row[start]:
                    end += 1
                if end - start >= 3:
                    row = row[:start] + row[end:]
                    removed = True
                    break
                start = end
            if not removed:
                return row
    memo = {}
    def solve(row, balls):
        if row == '':
            return 0
        if balls == '':
            return -1
        key = (row, balls)
        if key in memo:
            return memo[key]
        best = float('inf')
        for p in range(len(row) + 1):
            for c in sorted(set(balls)):
                after = collapse(row[:p] + c + row[p:])
                r = solve(after, balls.replace(c, '', 1))
                if r != -1:
                    best = min(best, r + 1)
        memo[key] = -1 if best == float('inf') else best
        return memo[key]
    return solve(board, ''.join(sorted(hand)))`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 17, 3: 18, 4: 19, 5: 21, 6: 24, 7: 26, 8: 27, 9: 28, 10: 29, 11: 30, 12: 31, 13: 33, 14: 34, 15: 35 }
