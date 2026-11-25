// Count the move sequences of length at most maxMove that carry the ball off the grid. Each call is
// explore(r, c, moves). A cell outside the grid counts 1 (the sequence ends there). Results are memoised
// on (row, column, moves), and the answer is taken modulo 1000000007.

export const MOD = 1000000007

export const phases = [
  { id: 'init', label: 'Start', description: 'Create the empty memo and start at the given cell with maxMove moves.' },
  { id: 'bounds', label: 'Outside grid', description: 'The ball has left the grid, so this sequence counts once.' },
  { id: 'move_check', label: 'No moves left', description: 'With no moves left and the ball still inside, this branch counts zero.' },
  { id: 'memo_hit', label: 'Memo hit', description: 'This state was solved before, so reuse its stored count.' },
  { id: 'explore', label: 'Try direction', description: 'Try one of the four directions with one fewer move.' },
  { id: 'accumulate', label: 'Add branch', description: 'Add the count from the direction that just returned.' },
  { id: 'memoize', label: 'Store', description: 'Store the total for this state, reduced modulo 1000000007.' },
  { id: 'result', label: 'Result', description: 'The answer is the count for the starting state.' },
]

// Official constraints: 1 <= m, n <= 50; 0 <= maxMove <= 50; 0 <= startRow < m; 0 <= startColumn < n.
// Visual limit (not an official constraint): the frame trace is capped at 12 for each of m, n and maxMove
// so the number of stored frames stays small. The solver below works for every official input.
export const VISUAL_LIMIT = 12

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with m, n, maxMove, startRow and startColumn.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Enter a JSON object with m, n, maxMove, startRow and startColumn.')
  const { m, n, maxMove, startRow, startColumn } = data
  for (const [name, value] of Object.entries({ m, n, maxMove, startRow, startColumn })) {
    if (!Number.isInteger(value)) throw new Error(`${name} must be an integer.`)
  }
  if (m < 1 || m > 50 || n < 1 || n > 50) throw new Error('m and n must be between 1 and 50.')
  if (maxMove < 0 || maxMove > 50) throw new Error('maxMove must be between 0 and 50.')
  if (startRow < 0 || startRow >= m) throw new Error('startRow must be inside the grid rows.')
  if (startColumn < 0 || startColumn >= n) throw new Error('startColumn must be inside the grid columns.')
  if (m > VISUAL_LIMIT || n > VISUAL_LIMIT || maxMove > VISUAL_LIMIT) {
    throw new Error(`Visual limit: m, n and maxMove are shown up to ${VISUAL_LIMIT} in the trace.`)
  }
  return { m, n, maxMove, startRow, startColumn }
}

const DIRECTIONS = [
  { name: 'down', dr: 1, dc: 0 },
  { name: 'up', dr: -1, dc: 0 },
  { name: 'right', dr: 0, dc: 1 },
  { name: 'left', dr: 0, dc: -1 },
]

export function buildTrace(input) {
  const { m, n, maxMove, startRow, startColumn } = input
  const frames = []
  const memo = new Map()
  const stack = []
  let lastMemo = null

  const push = fields => frames.push({
    r: null, c: null, moves: null, dir: null, next: null, total: null, value: null, memoHit: false,
    memoSize: memo.size, lastMemo, stack: stack.map(call => ({ ...call })), ...fields,
  })

  function explore(r, c, moves) {
    stack.push({ r, c, moves })
    try {
      if (r < 0 || r >= m || c < 0 || c >= n) {
        push({ phase: 'bounds', activeLine: 4, r, c, moves, value: 1,
          message: `(${r}, ${c}) is outside the ${m}×${n} grid, so this sequence counts 1.` })
        return 1
      }
      if (moves === 0) {
        push({ phase: 'move_check', activeLine: 5, r, c, moves, value: 0,
          message: `No moves left at (${r}, ${c}) and still inside, so this branch counts 0.` })
        return 0
      }
      const key = `${r},${c},${moves}`
      if (memo.has(key)) {
        const value = memo.get(key)
        push({ phase: 'memo_hit', activeLine: 6, r, c, moves, value, memoHit: true,
          message: `Memo hit for (${r}, ${c}, ${moves}): reuse ${value}.` })
        return value
      }
      let total = 0
      push({ phase: 'explore', activeLine: 7, r, c, moves, total,
        message: `Start the total for (${r}, ${c}, ${moves}) at 0.` })
      for (const dir of DIRECTIONS) {
        const nr = r + dir.dr
        const nc = c + dir.dc
        push({ phase: 'explore', activeLine: 9, r, c, moves, dir: dir.name, next: [nr, nc], total,
          message: `Try ${dir.name}: move to (${nr}, ${nc}) with ${moves - 1} moves left.` })
        const part = explore(nr, nc, moves - 1)
        total += part
        push({ phase: 'accumulate', activeLine: 9, r, c, moves, dir: dir.name, next: [nr, nc], total, value: part,
          message: `${dir.name} contributes ${part}. Running total ${total}.` })
      }
      const value = total % MOD
      memo.set(key, value)
      lastMemo = { r, c, moves, value }
      push({ phase: 'memoize', activeLine: 10, r, c, moves, total, value,
        message: `Store (${r}, ${c}, ${moves}) = ${value} (modulo 1000000007).` })
      return value
    } finally {
      stack.pop()
    }
  }

  push({ phase: 'init', activeLine: 2, r: startRow, c: startColumn, moves: maxMove,
    message: `Start at (${startRow}, ${startColumn}) with ${maxMove} moves in a ${m}×${n} grid.` })
  const result = explore(startRow, startColumn, maxMove)
  push({ phase: 'result', activeLine: 12, r: startRow, c: startColumn, moves: maxMove, value: result,
    message: `Result: ${result} move sequences leave the grid.` })
  return { input, result, frames }
}

export const code = [
  'FUNCTION findPaths(m, n, maxMove, startRow, startColumn)',
  '  memo ← empty map',
  '  FUNCTION explore(r, c, moves)',
  '    IF (r, c) is outside the grid THEN RETURN 1',
  '    IF moves = 0 THEN RETURN 0',
  '    IF (r, c, moves) is in memo THEN RETURN memo[(r, c, moves)]',
  '    total ← 0',
  '    FOR EACH direction IN (down, up, right, left)',
  '      total ← total + explore(next cell, moves - 1)',
  '    memo[(r, c, moves)] ← total MOD 1000000007',
  '    RETURN memo[(r, c, moves)]',
  '  RETURN explore(startRow, startColumn, maxMove)',
]

export const python = `def find_paths(m, n, max_move, start_row, start_column):
    MOD = 10 ** 9 + 7
    memo = {}
    def explore(r, c, moves):
        if r < 0 or r >= m or c < 0 or c >= n:
            return 1
        if moves == 0:
            return 0
        if (r, c, moves) in memo:
            return memo[(r, c, moves)]
        total = 0
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            total += explore(r + dr, c + dc, moves - 1)
        memo[(r, c, moves)] = total % MOD
        return memo[(r, c, moves)]
    return explore(start_row, start_column, max_move)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 3, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11, 8: 12, 9: 13, 10: 14, 11: 15, 12: 16 }
