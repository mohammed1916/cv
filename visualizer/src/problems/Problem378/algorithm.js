// Kth Smallest Element in a Sorted Matrix.
// Heap over columns: each column is sorted, so its frontier is one cell that moves down.
// Pop the smallest frontier k - 1 times; each pop moves that column's frontier one row down.
// The heap top after k - 1 pops is the answer. Duplicates count separately toward k.

export const phases = [
  { id: 'init', label: 'Heapify first row', description: 'Each column starts at its top cell. Build a min-heap over the first row.' },
  { id: 'pop', label: 'Extract minimum', description: 'Pop the smallest frontier cell. This is one more value in sorted order.' },
  { id: 'push', label: 'Advance column', description: 'Push the cell below the popped one, which keeps that column\'s frontier in the heap.' },
  { id: 'skip', label: 'Column end', description: 'The popped cell is in the last row, so its column has no next cell to push.' },
  { id: 'done', label: 'Answer', description: 'After k - 1 pops, the heap top is the k-th smallest cell.' },
]

// Official constraints: matrix is n x n with 1 <= n <= 300, rows and columns sorted in non-decreasing order,
// -10^9 <= value <= 10^9, and 1 <= k <= n^2.
// Visual limit (not an official rule): the trace is capped at n = 8 so the grid and heap stay readable.
const VISUAL_MAX_N = 8

export function parseInput(text) {
  let parsed
  try { parsed = JSON.parse(String(text ?? '')) } catch { throw new Error('Input must be JSON like {"matrix":[[1,2],[3,4]],"k":2}.') }
  const { matrix, k } = parsed ?? {}
  if (!Array.isArray(matrix) || matrix.length < 1 || matrix.length > 300) throw new Error('matrix must be an array of 1 to 300 rows.')
  const n = matrix.length
  if (!matrix.every(row => Array.isArray(row) && row.length === n)) throw new Error('matrix must be square: n rows of n values each.')
  if (!matrix.flat().every(value => Number.isInteger(value) && Math.abs(value) <= 1e9)) throw new Error('Each value must be an integer from -10^9 to 10^9.')
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (j > 0 && matrix[i][j] < matrix[i][j - 1]) throw new Error('Each row must be sorted in non-decreasing order.')
      if (i > 0 && matrix[i][j] < matrix[i - 1][j]) throw new Error('Each column must be sorted in non-decreasing order.')
    }
  }
  if (!Number.isInteger(k) || k < 1 || k > n * n) throw new Error(`k must be an integer from 1 to ${n * n}.`)
  if (n > VISUAL_MAX_N) throw new Error(`Visual limit: this visualizer traces matrices up to ${VISUAL_MAX_N} × ${VISUAL_MAX_N}. The solver itself accepts the full range.`)
  return { matrix: matrix.map(row => [...row]), k }
}

// Entries are ordered by value, then row, then column, so equal values have a fixed order.
const before = (a, b) => a.value < b.value || (a.value === b.value && (a.row < b.row || (a.row === b.row && a.col < b.col)))

function siftDown(heap, index) {
  for (;;) {
    const left = 2 * index + 1
    const right = left + 1
    let smallest = index
    if (left < heap.length && before(heap[left], heap[smallest])) smallest = left
    if (right < heap.length && before(heap[right], heap[smallest])) smallest = right
    if (smallest === index) return
    ;[heap[index], heap[smallest]] = [heap[smallest], heap[index]]
    index = smallest
  }
}

function siftUp(heap, index) {
  while (index > 0) {
    const parent = (index - 1) >> 1
    if (!before(heap[index], heap[parent])) return
    ;[heap[index], heap[parent]] = [heap[parent], heap[index]]
    index = parent
  }
}

export function buildTrace({ matrix, k }) {
  const n = matrix.length
  const heap = matrix[0].map((value, col) => ({ value, row: 0, col }))
  const frames = []
  const extracted = []
  const push = fields => frames.push({ ...fields, heap: heap.map(item => ({ ...item })), extracted: [...extracted], k, n })

  for (let index = Math.floor(heap.length / 2) - 1; index >= 0; index--) siftDown(heap, index)
  push({ phase: 'init', row: 0, col: null, popped: null, pushed: null, activeLine: 4, message: `Heapify the first row: the heap top is ${heap[0].value}.`,
    why: `Each column starts at its top cell, and the heap keeps the smallest of those ${n} cells on top. The smallest value in the whole matrix must be one of them.` })

  for (let count = 1; count <= k - 1; count++) {
    const top = heap[0]
    const last = heap.pop()
    if (heap.length > 0) { heap[0] = last; siftDown(heap, 0) }
    extracted.push(top.value)
    push({ phase: 'pop', row: top.row, col: top.col, popped: top, pushed: null, activeLine: 6,
      message: `Extraction ${count} of ${k - 1}: pop ${top.value} from column ${top.col} (row ${top.row}).`,
      why: `The heap top ${top.value} is the smallest unseen cell, so it is the ${count}-th value in sorted order. We take it out and repeat until ${k - 1} values are removed.` })

    if (top.row + 1 < n) {
      const next = { value: matrix[top.row + 1][top.col], row: top.row + 1, col: top.col }
      heap.push(next)
      siftUp(heap, heap.length - 1)
      push({ phase: 'push', row: next.row, col: next.col, popped: top, pushed: next, activeLine: 8,
        message: `Push matrix[${next.row}][${next.col}] = ${next.value} to continue column ${next.col}.`,
        compare: { left: { label: 'pushed', value: next.value }, right: { label: 'popped', value: top.value }, op: '>=', verdict: 'Columns are sorted, so the cell below is never smaller.' },
        why: `Column ${top.col} is sorted, so the cell below ${top.value} is at least ${top.value}. Adding it keeps that column's next candidate in the heap.` })
    } else {
      push({ phase: 'skip', row: top.row, col: top.col, popped: top, pushed: null, activeLine: 7,
        message: `Row ${top.row} is the last row, so column ${top.col} has nothing to push.`,
        why: `Row ${top.row} is the bottom row, so column ${top.col} has no cell below to offer. That column simply drops out of the heap.` })
    }
  }

  // The pop loop has run k - 1 times, so it stops; the heap top is the answer.
  const result = heap[0].value
  push({ phase: 'done', row: heap[0].row, col: heap[0].col, popped: null, pushed: null, activeLine: 9,
    message: `Answer: the heap top ${result} is the ${k}-th smallest cell.`,
    why: `The loop stops after ${k - 1} extractions, so the heap top is the next value in sorted order, which is the ${k}-th smallest.` })
  return { input: { matrix, k }, result, frames }
}

export const code = [
  'FUNCTION kthSmallest(matrix, k)',
  '  n ← number of rows',
  '  heap ← (matrix[0][j], row 0, column j) for each column j',
  '  heapify(heap)',
  '  REPEAT k − 1 TIMES',
  '    (value, i, j) ← pop minimum from heap',
  '    IF i + 1 < n THEN',
  '      push (matrix[i + 1][j], i + 1, j) onto heap',
  '  RETURN value at the top of heap',
]

export const python = `import heapq

def kthSmallest(matrix, k):
    n = len(matrix)
    heap = [(matrix[0][j], 0, j) for j in range(n)]
    heapq.heapify(heap)
    for _ in range(k - 1):
        value, i, j = heapq.heappop(heap)
        if i + 1 < n:
            heapq.heappush(heap, (matrix[i + 1][j], i + 1, j))
    return heap[0][0]`

// Pseudocode line -> Python line (Python has an import line and a blank line first).
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11 }
