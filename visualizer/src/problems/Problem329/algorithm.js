// Memoized DFS from every cell. A cell's answer is 1 plus the best answer among its strictly
// larger neighbours, so each cell is solved once and cached in memo. Moves only go to a
// strictly larger value, which means the recursion never revisits a cell on the current path.

// Visual limit (not an official bound): the trace shows at most this many rows and columns.
export const VISUAL_LIMIT = 8

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty memo grid and a global best of 0.' },
  { id: 'enter', label: 'Enter cell', description: 'Return a cached answer, or start this cell at length 1 and explore its neighbours.' },
  { id: 'neighbor', label: 'Check neighbour', description: 'Only a strictly larger neighbour can extend the path from the current cell.' },
  { id: 'extend', label: 'Extend', description: 'Take the best answer through a larger neighbour: length = max(length, 1 + neighbour answer).' },
  { id: 'store', label: 'Store memo', description: 'Save this cell’s answer in memo so later visits reuse it.' },
  { id: 'scan', label: 'Scan start', description: 'A longest path can start at any cell, so compare each cell’s answer with the global best.' },
  { id: 'done', label: 'Complete', description: 'Return the global best.' },
]

export const code = [
  'FUNCTION longestIncreasingPath(matrix)',
  '  memo ← grid of unknown values',
  '  best ← 0',
  '  FUNCTION dfs(r, c)',
  '    IF memo[r][c] is known THEN RETURN memo[r][c]',
  '    length ← 1',
  '    FOR EACH direction (dr, dc)',
  '      (nr, nc) ← (r + dr, c + dc)',
  '      IF (nr, nc) is inside AND matrix[nr][nc] > matrix[r][c] THEN',
  '        length ← max(length, 1 + dfs(nr, nc))',
  '    memo[r][c] ← length; RETURN length',
  '  FOR EACH cell (r, c): best ← max(best, dfs(r, c))',
  '  RETURN best',
]

export const python = `def longest_increasing_path(matrix):
    rows, cols = len(matrix), len(matrix[0])
    memo = [[0] * cols for _ in range(rows)]
    def dfs(r, c):
        if memo[r][c]:
            return memo[r][c]
        length = 1
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > matrix[r][c]:
                length = max(length, 1 + dfs(nr, nc))
        memo[r][c] = length
        return length
    best = 0
    for r in range(rows):
        for c in range(cols):
            best = max(best, dfs(r, c))
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 3, 3: 14, 4: 4, 5: 5, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 17, 13: 18 }

// Input is JSON: a non-empty rectangular array of integers, or { "matrix": [[...]] }.
// Official bounds (checked against the local statement): 1 <= m, n <= 200 and
// 0 <= matrix[i][j] <= 2^31 - 1. The visual limit is stricter.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use a JSON matrix, for example [[9,9,4],[6,6,8],[2,1,1]].')
  }
  const matrix = Array.isArray(data) ? data : data?.matrix
  if (!Array.isArray(matrix) || matrix.length === 0 || !matrix.every(Array.isArray)) {
    throw new Error('matrix must be an array of rows.')
  }
  const cols = matrix[0].length
  if (cols === 0 || !matrix.every(row => row.length === cols)) throw new Error('Every row needs the same, nonzero length.')
  if (!matrix.every(row => row.every(value => Number.isInteger(value) && value >= 0 && value <= 2 ** 31 - 1))) {
    throw new Error('Each cell must be an integer from 0 to 2^31 - 1.')
  }
  if (matrix.length > 200 || cols > 200) throw new Error('The matrix can be at most 200 by 200.')
  if (matrix.length > VISUAL_LIMIT || cols > VISUAL_LIMIT) throw new Error(`Visual limit: this trace shows at most ${VISUAL_LIMIT} by ${VISUAL_LIMIT}.`)
  return matrix.map(row => [...row])
}

export function buildTrace(matrix) {
  const rows = matrix.length
  const cols = matrix[0].length
  const memo = matrix.map(row => row.map(() => 0)) // 0 means unknown; every answer is at least 1
  const stack = []
  const frames = []
  let best = 0
  let bestCell = null
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]]

  const push = fields => frames.push({
    memo: memo.map(row => [...row]),
    stack: stack.map(cell => [...cell]),
    best,
    bestCell: bestCell ? [...bestCell] : null,
    active: null,
    neighbor: null,
    length: null,
    why: null,
    compare: null,
    ...fields,
  })

  function dfs(r, c) {
    if (memo[r][c]) {
      push({ phase: 'enter', activeLine: 5, active: [r, c], length: memo[r][c],
        why: `(${r},${c}) already has the answer ${memo[r][c]} in memo, so the search reuses it instead of exploring again.`,
        message: `(${r},${c}) is already in memo as ${memo[r][c]}: reuse it.` })
      return memo[r][c]
    }
    stack.push([r, c])
    let length = 1
    push({ phase: 'enter', activeLine: 6, active: [r, c], length,
      why: `Start (${r},${c}) = ${matrix[r][c]} with length 1, the path that holds only this cell. Its larger neighbours decide whether the path can grow.`,
      message: `Enter (${r},${c}) = ${matrix[r][c]}: start with length 1.` })
    for (const [dr, dc] of dirs) {
      const nr = r + dr
      const nc = c + dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
      if (matrix[nr][nc] > matrix[r][c]) {
        push({ phase: 'neighbor', activeLine: 9, active: [r, c], neighbor: [nr, nc], length,
          why: `(${nr},${nc}) = ${matrix[nr][nc]} is larger than ${matrix[r][c]}, so the path can step from (${r},${c}) into it. Its best length must be known first.`,
          compare: { left: { label: `Neighbour (${nr},${nc})`, value: matrix[nr][nc] }, right: { label: 'Current cell', value: matrix[r][c] }, op: '>', verdict: 'Larger, so the step is allowed.' },
          message: `(${nr},${nc}) = ${matrix[nr][nc]} is larger than ${matrix[r][c]}: explore it.` })
        const sub = dfs(nr, nc)
        const before = length
        length = Math.max(length, 1 + sub)
        push({ phase: 'extend', activeLine: 10, active: [r, c], length,
          why: `Through (${nr},${nc}) the path reaches ${1 + sub}. The cell keeps the longer of its current length ${before} and ${1 + sub}.`,
          compare: { left: { label: 'Through neighbour', value: 1 + sub }, right: { label: 'Length so far', value: before }, op: 1 + sub > before ? '>' : '<=', verdict: 1 + sub > before ? 'Longer, so the length grows.' : 'Not longer, so the length stays.' },
          message: `Through (${nr},${nc}) the path reaches ${1 + sub}; length is now ${length}.` })
      } else {
        push({ phase: 'neighbor', activeLine: 9, active: [r, c], neighbor: [nr, nc], length,
          why: `(${nr},${nc}) = ${matrix[nr][nc]} is not larger than ${matrix[r][c]}, so a path cannot step into it. The step is skipped.`,
          compare: { left: { label: `Neighbour (${nr},${nc})`, value: matrix[nr][nc] }, right: { label: 'Current cell', value: matrix[r][c] }, op: '<=', verdict: 'Not larger, so the step is skipped.' },
          message: `(${nr},${nc}) = ${matrix[nr][nc]} is not larger than ${matrix[r][c]}: skip it.` })
      }
    }
    memo[r][c] = length
    stack.pop()
    push({ phase: 'store', activeLine: 11, active: [r, c], length,
      why: `The best path starting at (${r},${c}) has length ${length}. Saving it in memo means later visits return this value at once.`,
      message: `memo[(${r},${c})] = ${length}.` })
    return length
  }

  push({ phase: 'init', activeLine: 2,
    why: `We do this step and repeat it until every cell has been scanned and its longest path is known. First, the memo grid starts empty, because no answer is known yet.`,
    message: `Empty ${rows} by ${cols} memo grid, global best 0.` })
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const value = dfs(r, c)
      const prev = best
      if (value > best) {
        best = value
        bestCell = [r, c]
      }
      push({ phase: 'scan', activeLine: 12, active: [r, c], length: value,
        why: `The longest path from (${r},${c}) is ${value}. A longest path can start at any cell, so this is compared with the best seen so far.`,
        compare: { left: { label: `Path from (${r},${c})`, value }, right: { label: 'Best before', value: prev }, op: value > prev ? '>' : '<=', verdict: value > prev ? 'Longer, so it becomes the global best.' : 'Not longer, so the global best stays.' },
        message: `Best path starting at (${r},${c}) is ${value}; global best ${best}.` })
    }
  }
  push({ phase: 'done', activeLine: 13, active: bestCell, length: best,
    why: `The loop stops here because every cell has been scanned. The longest increasing path has length ${best}.`,
    message: `Longest increasing path = ${best}.` })
  return { input: matrix.map(row => [...row]), result: best, frames }
}
