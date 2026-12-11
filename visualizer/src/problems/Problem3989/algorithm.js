export const code = `the largest number of columns that can be kept in order
  set best to 0
  for each column j from 0 to the last column
    set length at j to 1
    for each earlier column i from 0 to j minus 1
      if every row differs by at most limit between column i and column j
        if length at i plus 1 is larger than length at j then set length at j to length at i plus 1
    if length at j is larger than best then set best to length at j
  return best`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = text => {
  const at = code.findIndex(c => c.text.includes(text))
  if (at < 0) throw new Error(`Missing pseudocode line: ${text}`)
  return at + 1
}

export const python = `def max_consistent_columns(grid, limit):
    rows = len(grid)
    cols = len(grid[0])
    length = [0] * cols
    best = 0
    for j in range(cols):
        length[j] = 1
        for i in range(j):
            if all(abs(grid[r][i] - grid[r][j]) <= limit for r in range(rows)):
                length[j] = max(length[j], length[i] + 1)
        best = max(best, length[j])
    return best
`
const pyLines = python.split('\n')
const P = text => {
  const at = pyLines.findIndex(line => line.includes(text))
  if (at < 0) throw new Error(`Missing python line: ${text}`)
  return at + 1
}

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || !Array.isArray(input.grid) || !Number.isInteger(input.limit)) {
    throw new Error('Use an object with grid (array of rows) and integer limit.')
  }
  const { grid, limit } = input
  if (grid.length < 1 || grid.length > 5) throw new Error('grid has 1 to 5 rows in this visualization.')
  const width = grid[0].length
  if (width < 1 || width > 8) throw new Error('grid has 1 to 8 columns in this visualization.')
  if (!grid.every(row => Array.isArray(row) && row.length === width && row.every(v => Number.isInteger(v) && v >= -20 && v <= 20))) {
    throw new Error('Every row must have the same length, with integers from -20 to 20.')
  }
  if (limit < 0 || limit > 20) throw new Error('limit is an integer from 0 to 20 in this visualization.')
  return { grid, limit }
}

export function buildTrace({ grid, limit }) {
  const rows = grid.length
  const cols = grid[0].length
  const frames = []
  const length = Array(cols).fill(0)
  let best = 0
  frames.push({ pythonLine: P('rows = len(grid)'), phase: 'start', activeLine: L('set best to 0'), i: -1, j: -1, row: -1, ok: null, length: [...length], best, message: `Check ${cols} columns against limit ${limit}.` })
  for (let j = 0; j < cols; j++) {
    length[j] = 1
    frames.push({ pythonLine: P('length[j] = 1'), phase: 'column', activeLine: L('set length at j to 1'), i: -1, j, row: -1, ok: null, length: [...length], best, message: `Column ${j} can always stand alone.` })
    for (let i = 0; i < j; i++) {
      let failRow = -1
      for (let r = 0; r < rows; r++) {
        if (Math.abs(grid[r][i] - grid[r][j]) > limit) { failRow = r; break }
      }
      const ok = failRow === -1
      if (ok && length[i] + 1 > length[j]) length[j] = length[i] + 1
      frames.push({ pythonLine: P('if all(abs'), phase: 'pair', activeLine: L('if every row differs'), i, j, row: failRow, ok, length: [...length], best,
        message: ok ? `Columns ${i} and ${j} are compatible in every row; length at ${j} is ${length[j]}.` : `Row ${failRow} differs by more than ${limit} between columns ${i} and ${j}.` })
    }
    if (length[j] > best) best = length[j]
    frames.push({ pythonLine: P('best = max(best'), phase: 'record', activeLine: L('if length at j is larger than best'), i: -1, j, row: -1, ok: null, length: [...length], best, message: `Best kept run is ${best}.` })
  }
  frames.push({ pythonLine: P('return best'), phase: 'done', activeLine: L('return best'), i: -1, j: -1, row: -1, ok: null, length: [...length], best, message: `At most ${best} column${best === 1 ? '' : 's'} can be kept.` })
  return { input: { grid, limit }, result: best, frames }
}

export const alternatives = [
  {
    id: 'subset-bitmask',
    name: 'Bitmask over every column subset',
    intuition: 'Treat each non-empty set of columns as a bitmask. Keep only the sets whose neighbouring picks are compatible in every row, and take the largest. It is exact and needs no table, but it visits all 2^c subsets, so it is only practical for a handful of columns.',
    time: 'O(2^c x c x r)',
    space: 'O(c)',
    code: `def max_consistent_columns(grid, limit):
    rows = len(grid)
    cols = len(grid[0])
    best = 0
    for mask in range(1, 1 << cols):
        picked = [c for c in range(cols) if mask >> c & 1]
        if all(all(abs(grid[r][a] - grid[r][b]) <= limit for r in range(rows))
               for a, b in zip(picked, picked[1:])):
            best = max(best, len(picked))
    return best`,
    python: `def max_consistent_columns(grid, limit):
    rows = len(grid)
    cols = len(grid[0])
    best = 0
    for mask in range(1, 1 << cols):
        picked = [c for c in range(cols) if mask >> c & 1]
        if all(all(abs(grid[r][a] - grid[r][b]) <= limit for r in range(rows))
               for a, b in zip(picked, picked[1:])):
            best = max(best, len(picked))
    return best`,
  },
  {
    id: 'memoized-longest-path',
    name: 'Memoized longest path from each column',
    intuition: 'Treat each column as a node, with an edge from an earlier column to a later one when they are compatible in every row. The answer is the longest path in this forward-only graph. A memoized recursion asks, for each column, how long a chain can start there and continue to the right, and stores each answer once. It reads the same graph as the forward table, starting from the other end.',
    time: 'O(c^2 x r)',
    space: 'O(c) for the memo, plus recursion depth',
    code: `def max_consistent_columns(grid, limit):
    rows = len(grid)
    cols = len(grid[0])
    memo = {}

    def compatible(a, b):
        return all(abs(grid[r][a] - grid[r][b]) <= limit for r in range(rows))

    def chain_from(j):
        if j in memo:
            return memo[j]
        result = 1
        for k in range(j + 1, cols):
            if compatible(j, k):
                result = max(result, 1 + chain_from(k))
        memo[j] = result
        return result

    return max((chain_from(j) for j in range(cols)), default=0)`,
    python: `def max_consistent_columns(grid, limit):
    rows = len(grid)
    cols = len(grid[0])
    memo = {}

    def compatible(a, b):
        return all(abs(grid[r][a] - grid[r][b]) <= limit for r in range(rows))

    def chain_from(j):
        if j in memo:
            return memo[j]
        result = 1
        for k in range(j + 1, cols):
            if compatible(j, k):
                result = max(result, 1 + chain_from(k))
        memo[j] = result
        return result

    return max((chain_from(j) for j in range(cols)), default=0)`,
  },
]
