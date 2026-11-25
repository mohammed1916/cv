// Fenwick tree (binary indexed tree): each tree cell p (1-based) stores the sum of the
// lowest set bit's worth of elements ending at p. Updates add a delta up the tree, and prefix
// sums walk down the tree, so both take O(log n).
//
// Constraints (checked against local-reference/leetcode/raw/range-sum-query-mutable.json):
// 1 <= nums.length <= 3 * 10^4, -100 <= nums[i] <= 100, -100 <= val <= 100, 0 <= index < n,
// 0 <= left <= right < n, at most 3 * 10^4 calls.
// VISUAL LIMIT: each frame copies the array and the tree, so the trace accepts at most
// VISUAL_LIMIT elements and VISUAL_LIMIT operations. The solver itself has no such limit.

export const VISUAL_LIMIT = 64

export const phases = [
  { id: 'init', label: 'Start', description: 'Copy the values and start with an all-zero Fenwick tree.' },
  { id: 'build', label: 'Build element', description: 'Insert one original value into the tree.' },
  { id: 'climb', label: 'Climb tree', description: 'Add a change to each tree cell that covers this index: p += lowest set bit of p.' },
  { id: 'update', label: 'Update value', description: 'Replace a value and compute the change (delta) that must reach the tree.' },
  { id: 'prefix', label: 'Prefix walk', description: 'Walk down the tree: total += cell p, then p -= lowest set bit of p.' },
  { id: 'query', label: 'Answer query', description: 'sumRange is the prefix up to right minus the prefix up to left-1.' },
  { id: 'done', label: 'Complete', description: 'Every operation has been answered.' },
]

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON with nums and operations, as in the examples.')
  }
  const { nums, operations } = data ?? {}
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 30000) throw new Error('nums must have 1 to 30000 integers.')
  if (!nums.every(value => Number.isInteger(value) && value >= -100 && value <= 100)) {
    throw new Error('Each nums value must be an integer from -100 to 100.')
  }
  if (!Array.isArray(operations) || operations.length > 30000) throw new Error('operations must be an array of at most 30000 calls.')
  const n = nums.length
  for (const op of operations) {
    if (op?.type === 'update') {
      if (!Number.isInteger(op.index) || op.index < 0 || op.index >= n) throw new Error(`update index must be between 0 and ${n - 1}.`)
      if (!Number.isInteger(op.value) || op.value < -100 || op.value > 100) throw new Error('update value must be an integer from -100 to 100.')
    } else if (op?.type === 'sumRange') {
      if (!Number.isInteger(op.left) || !Number.isInteger(op.right) || op.left < 0 || op.right >= n || op.left > op.right) {
        throw new Error(`sumRange needs 0 <= left <= right < ${n}.`)
      }
    } else {
      throw new Error('Each operation type must be "update" or "sumRange".')
    }
  }
  if (n > VISUAL_LIMIT || operations.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: this trace draws at most ${VISUAL_LIMIT} elements and ${VISUAL_LIMIT} operations.`)
  }
  return { nums: [...nums], operations: operations.map(op => ({ ...op })) }
}

export function buildTrace({ nums, operations }) {
  const n = nums.length
  const values = [...nums]
  const tree = Array(n + 1).fill(0)
  const frames = []
  const results = []
  let opIndex = null
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, opIndex,
    values: [...values],
    tree: [...tree],
    activeIndex: null,
    activeTree: null,
    total: null,
    result: null,
    results: [...results],
    ...extra,
  })
  // Adds delta to every tree cell that covers the 1-based position p0.
  const add = (p0, delta, label) => {
    for (let p = p0; p <= n; p += p & -p) {
      tree[p] += delta
      snap('climb', 6, `${label}: tree cell ${p} changes by ${delta}.`, { activeTree: p })
    }
  }
  // Sums tree cells down from the 1-based position p0.
  const prefix = (p0, label) => {
    let total = 0
    for (let p = p0; p > 0; p -= p & -p) {
      total += tree[p]
      snap('prefix', 8, `${label}: add tree cell ${p}; running total ${total}.`, { activeTree: p, total })
    }
    return total
  }

  snap('init', 3, `Copy the ${n} values and start with an all-zero tree.`)
  nums.forEach((value, index) => {
    snap('build', 4, `Insert element ${index} (value ${value}) into the tree.`, { activeIndex: index })
    add(index + 1, value, `Build element ${index}`)
  })

  operations.forEach((op, index) => {
    opIndex = index
    if (op.type === 'update') {
      const delta = op.value - values[op.index]
      values[op.index] = op.value
      snap('update', 10, `Set element ${op.index} to ${op.value}; the tree needs a change of ${delta}.`, { activeIndex: op.index })
      add(op.index + 1, delta, `Update element ${op.index}`)
    } else {
      const high = prefix(op.right + 1, `Prefix through ${op.right}`)
      const low = prefix(op.left, `Prefix through ${op.left - 1}`)
      const result = high - low
      results.push(result)
      snap('query', 12, `sumRange(${op.left}, ${op.right}) = ${high} - ${low} = ${result}.`, { result, total: result })
    }
  })

  opIndex = null
  snap('done', 12, `All ${operations.length} operations are answered.`)
  return { input: { nums, operations }, result: [...results], frames }
}

export const code = [
  'CLASS NumArray',
  '  FUNCTION constructor(nums)',
  '    values ← copy of nums; n ← length(nums); tree ← n+1 zeros',
  '    FOR EACH index i with value v: add(i + 1, v)',
  '  FUNCTION add(p, delta)',
  '    WHILE p ≤ n: tree[p] ← tree[p] + delta; p ← p + lowbit(p)',
  '  FUNCTION prefix(p)',
  '    total ← 0; WHILE p > 0: total ← total + tree[p]; p ← p − lowbit(p); RETURN total',
  '  FUNCTION update(index, val)',
  '    delta ← val − values[index]; values[index] ← val; add(index + 1, delta)',
  '  FUNCTION sumRange(left, right)',
  '    RETURN prefix(right + 1) − prefix(left)',
]

export const python = `class NumArray:
    def __init__(self, nums):
        self.n = len(nums)
        self.values = list(nums)
        self.bit = [0] * (self.n + 1)
        for i, v in enumerate(nums):
            self._add(i + 1, v)
    def _add(self, p, delta):
        while p <= self.n:
            self.bit[p] += delta
            p += p & -p
    def _prefix(self, p):
        total = 0
        while p > 0:
            total += self.bit[p]
            p -= p & -p
        return total
    def update(self, index, val):
        delta = val - self.values[index]
        self.values[index] = val
        self._add(index + 1, delta)
    def sumRange(self, left, right):
        return self._prefix(right + 1) - self._prefix(left)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 8, 6: 10, 7: 12, 8: 14, 9: 18, 10: 19, 11: 22, 12: 23 }
