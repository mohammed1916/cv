// Two-dimensional Fenwick tree: tree cell (i, j) (1-based) stores the sum over a block whose
// size is set by the lowest set bits of i and j. Updates add a delta through every covering cell,
// and a rectangle sum is four corner prefix sums combined by inclusion-exclusion.
//
// Constraints: the local notes for this problem (manual/308.txt) are an unverified draft, so the
// numeric bounds were NOT checked. parseInput enforces only shape, integer values and in-range
// indices. Inputs are assumed rectangular and non-empty.
// VISUAL LIMIT: each frame copies the matrix and the tree, so the trace accepts at most
// VISUAL_LIMIT_SIDE rows/columns and VISUAL_LIMIT_OPERATIONS operations.

export const VISUAL_LIMIT_SIDE = 8
export const VISUAL_LIMIT_OPERATIONS = 30

export const phases = [
  { id: 'init', label: 'Start', description: 'Copy the matrix and start with an all-zero two-dimensional tree.' },
  { id: 'build', label: 'Build cell', description: 'Insert one original cell value into the tree.' },
  { id: 'climb', label: 'Climb tree', description: 'Add the change to each tree cell that covers this position, moving rows and columns by lowest set bit.' },
  { id: 'prefix', label: 'Prefix walk', description: 'Read one tree cell of a corner prefix sum and add it to the running total.' },
  { id: 'update', label: 'Update cell', description: 'Replace one matrix cell and compute the delta that must reach the tree.' },
  { id: 'query', label: 'Rectangle sum', description: 'Combine four corner prefix sums by inclusion-exclusion.' },
  { id: 'done', label: 'Complete', description: 'Every operation has been answered.' },
]

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON with matrix and operations, as in the examples.')
  }
  const { matrix, operations } = data ?? {}
  if (!Array.isArray(matrix) || matrix.length < 1 || !Array.isArray(matrix[0]) || matrix[0].length < 1) {
    throw new Error('matrix must be a non-empty rectangle of integers.')
  }
  const n = matrix[0].length
  if (!matrix.every(row => Array.isArray(row) && row.length === n && row.every(value => Number.isInteger(value)))) {
    throw new Error('matrix must be rectangular and contain only integers.')
  }
  const m = matrix.length
  if (!Array.isArray(operations)) throw new Error('operations must be an array.')
  for (const op of operations) {
    if (op?.type === 'update') {
      if (!Number.isInteger(op.row) || !Number.isInteger(op.col) || op.row < 0 || op.row >= m || op.col < 0 || op.col >= n) {
        throw new Error(`update needs 0 <= row < ${m} and 0 <= col < ${n}.`)
      }
      if (!Number.isInteger(op.value)) throw new Error('update value must be an integer.')
    } else if (op?.type === 'sumRegion') {
      const ok = [op.row1, op.row2, op.col1, op.col2].every(Number.isInteger)
        && op.row1 >= 0 && op.row1 <= op.row2 && op.row2 < m && op.col1 >= 0 && op.col1 <= op.col2 && op.col2 < n
      if (!ok) throw new Error(`sumRegion needs 0 <= row1 <= row2 < ${m} and 0 <= col1 <= col2 < ${n}.`)
    } else {
      throw new Error('Each operation type must be "update" or "sumRegion".')
    }
  }
  if (m > VISUAL_LIMIT_SIDE || n > VISUAL_LIMIT_SIDE || operations.length > VISUAL_LIMIT_OPERATIONS) {
    throw new Error(`Visual limit: this trace draws at most ${VISUAL_LIMIT_SIDE} x ${VISUAL_LIMIT_SIDE} cells and ${VISUAL_LIMIT_OPERATIONS} operations.`)
  }
  return { matrix: matrix.map(row => [...row]), operations: operations.map(op => ({ ...op })) }
}

export function buildTrace({ matrix, operations }) {
  const m = matrix.length
  const n = matrix[0].length
  const values = matrix.map(row => [...row])
  const tree = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  const frames = []
  const results = []
  let opIndex = null
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, opIndex,
    values: values.map(row => [...row]),
    tree: tree.map(row => [...row]),
    activeCell: null,
    activeTree: null,
    relatedCells: [],
    total: null,
    result: null,
    results: [...results],
    why: null,
    compare: null,
    ...extra,
  })
  // Adds delta to every tree cell covering the 1-based position (r0, c0).
  const add = (r0, c0, delta, label) => {
    for (let i = r0; i <= m; i += i & -i) {
      for (let j = c0; j <= n; j += j & -j) {
        tree[i][j] += delta
        snap('climb', 7, `${label}: tree cell (${i}, ${j}) changes by ${delta}.`, {
          activeTree: [i, j],
          why: `Tree cell (${i}, ${j}) covers the position (${r0}, ${c0}), so its stored sum takes the change ${delta}. The next cell is found by adding the lowest set bit of the row index.`,
          compare: { left: { label: 'Row index', value: i }, right: { label: 'Rows in tree', value: m }, op: i <= m ? '<=' : '>', verdict: i <= m ? 'Still inside the tree, so the climb continues.' : 'Past the last row, so the climb stops.' },
        })
      }
    }
  }
  // Sums tree cells for the rectangle of rows 1..r0 and columns 1..c0 (1-based corner).
  const prefix = (r0, c0, label) => {
    let total = 0
    for (let i = r0; i > 0; i -= i & -i) {
      for (let j = c0; j > 0; j -= j & -j) {
        total += tree[i][j]
        snap('prefix', 11, `${label}: read tree cell (${i}, ${j}); running total ${total}.`, {
          activeTree: [i, j],
          total,
          why: `Tree cell (${i}, ${j}) holds the sum of its block, ${tree[i][j]}. Adding it to the running total covers that block of the prefix rectangle.`,
          compare: { left: { label: 'Row index', value: i }, right: { label: 'Stop value', value: 0 }, op: i > 0 ? '>' : '<=', verdict: i > 0 ? 'Still above zero, so this cell is read and the walk moves down.' : 'Reached zero, so the walk stops.' },
        })
      }
    }
    return total
  }

  snap('init', 3, `Copy the ${m} x ${n} matrix and start with an all-zero tree.`, {
    why: `We do this step and repeat it until every matrix cell is inserted and all ${operations.length} operations are answered. The tree is still empty, so every sum starts at zero.`,
  })
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      snap('build', 4, `Insert cell (${r}, ${c}) with value ${values[r][c]}.`, {
        activeCell: { row: r, column: c },
        why: `Cell (${r}, ${c}) holds ${values[r][c]}. It is added at tree position (${r + 1}, ${c + 1}) so the tree can answer sums that include it.`,
      })
      add(r + 1, c + 1, values[r][c], `Build (${r}, ${c})`)
    }
  }

  operations.forEach((op, index) => {
    opIndex = index
    if (op.type === 'update') {
      const delta = op.value - values[op.row][op.col]
      values[op.row][op.col] = op.value
      snap('update', 14, `Set cell (${op.row}, ${op.col}) to ${op.value}; the tree needs a change of ${delta}.`,
        {
          activeCell: { row: op.row, column: op.col },
          why: `Cell (${op.row}, ${op.col}) changes from ${op.value - delta} to ${op.value}. The tree stores sums, so only the difference ${delta} has to be added.`,
        })
      add(op.row + 1, op.col + 1, delta, `Update (${op.row}, ${op.col})`)
    } else {
      const bottomRight = prefix(op.row2 + 1, op.col2 + 1, `Corner (${op.row2}, ${op.col2})`)
      const topRight = prefix(op.row1, op.col2 + 1, `Corner (${op.row1 - 1}, ${op.col2})`)
      const bottomLeft = prefix(op.row2 + 1, op.col1, `Corner (${op.row2}, ${op.col1 - 1})`)
      const topLeft = prefix(op.row1, op.col1, `Corner (${op.row1 - 1}, ${op.col1 - 1})`)
      const result = bottomRight - topRight - bottomLeft + topLeft
      const relatedCells = []
      for (let r = op.row1; r <= op.row2; r++) {
        for (let c = op.col1; c <= op.col2; c++) relatedCells.push({ row: r, column: c })
      }
      results.push(result)
      snap('query', 16, `sumRegion(${op.row1}, ${op.col1}, ${op.row2}, ${op.col2}) = ${bottomRight} - ${topRight} - ${bottomLeft} + ${topLeft} = ${result}.`,
        {
          result,
          total: result,
          relatedCells,
          why: `The rectangle from (${op.row1}, ${op.col1}) to (${op.row2}, ${op.col2}) is the big corner ${bottomRight} minus the strip above ${topRight} minus the strip left ${bottomLeft}, plus the overlap ${topLeft} that was removed twice. The answer is ${result}.`,
        })
    }
  })

  opIndex = null
  snap('done', 16, `All ${operations.length} operations are answered.`, {
    why: `The loop stops here because every one of the ${operations.length} operations has been handled, so there is nothing left to answer. The answers are ${results.join(', ') || 'none'}.`,
  })
  return { input: { matrix, operations }, result: [...results], frames }
}

export const code = [
  'CLASS NumMatrix',
  '  FUNCTION constructor(matrix)',
  '    values ← copy of matrix; tree ← (m+1) × (n+1) zeros',
  '    FOR EACH cell (r, c): add(r + 1, c + 1, value)',
  '  FUNCTION add(r, c, delta)',
  '    FOR i ← r; i ≤ m; i ← i + lowbit(i)',
  '      FOR j ← c; j ≤ n; j ← j + lowbit(j): tree[i][j] ← tree[i][j] + delta',
  '  FUNCTION prefix(r, c)',
  '    total ← 0',
  '    FOR i ← r; i > 0; i ← i − lowbit(i)',
  '      FOR j ← c; j > 0; j ← j − lowbit(j): total ← total + tree[i][j]',
  '    RETURN total',
  '  FUNCTION update(row, col, val)',
  '    delta ← val − values[row][col]; values[row][col] ← val; add(row + 1, col + 1, delta)',
  '  FUNCTION sumRegion(row1, col1, row2, col2)',
  '    RETURN prefix(row2 + 1, col2 + 1) − prefix(row1, col2 + 1) − prefix(row2 + 1, col1) + prefix(row1, col1)',
]

export const python = `class NumMatrix:
    def __init__(self, matrix):
        self.m = len(matrix)
        self.n = len(matrix[0])
        self.values = [row[:] for row in matrix]
        self.tree = [[0] * (self.n + 1) for _ in range(self.m + 1)]
        for r in range(self.m):
            for c in range(self.n):
                self._add(r + 1, c + 1, matrix[r][c])
    def _add(self, r, c, delta):
        i = r
        while i <= self.m:
            j = c
            while j <= self.n:
                self.tree[i][j] += delta
                j += j & -j
            i += i & -i
    def _prefix(self, r, c):
        total = 0
        i = r
        while i > 0:
            j = c
            while j > 0:
                total += self.tree[i][j]
                j -= j & -j
            i -= i & -i
        return total
    def update(self, row, col, val):
        delta = val - self.values[row][col]
        self.values[row][col] = val
        self._add(row + 1, col + 1, delta)
    def sumRegion(self, row1, col1, row2, col2):
        return (self._prefix(row2 + 1, col2 + 1) - self._prefix(row1, col2 + 1)
                - self._prefix(row2 + 1, col1) + self._prefix(row1, col1))`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 9, 5: 10, 6: 12, 7: 15, 8: 18, 9: 19, 10: 21, 11: 24, 12: 27, 13: 28, 14: 29, 15: 32, 16: 33 }
