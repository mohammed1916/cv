// Sliding window of the last k indices, scanned linearly for a value within t.
// Official constraints (not verified against local-reference; from problem knowledge):
// 1 <= nums.length <= 2*10^4, -10^9 <= nums[i] <= 10^9, 0 <= k <= 10^4 (or larger), 0 <= t <= 10^9.
// Visual note: the scan is O(n * min(k, n)); this is a teaching trace, not the bucket-sort optimum.

export const phases = [
  { id: 'start', label: 'Start', description: 'Check t; a negative t can never be satisfied.' },
  { id: 'loop', label: 'Next index', description: 'Take i and the window of indices within distance k before it.' },
  { id: 'remove', label: 'Drop old index', description: 'Index i − k − 1 is now too far away, so remove it from the window.' },
  { id: 'scan', label: 'Compare', description: 'Compare nums[i] with nums[j] for each j in the window: is |nums[i] − nums[j]| ≤ t?' },
  { id: 'match', label: 'Pair found', description: 'A pair has index distance ≤ k and value difference ≤ t. Return true.' },
  { id: 'add', label: 'Add index', description: 'Add index i to the window for the next positions.' },
  { id: 'done', label: 'Complete', description: 'No qualifying pair exists. Return false.' },
]

const TEXT = /^\s*(\[[^\]]*\])\s*k\s*=\s*(-?\d+)\s+t\s*=\s*(-?\d+)\s*$/

// Input text: a JSON array, then k and t, for example  [1,2,3,1] k=3 t=0
export function parseInput(text) {
  const match = TEXT.exec(String(text ?? ''))
  if (!match) throw new Error('Use the form [a, b, c] k=<number> t=<number>, for example [1,2,3,1] k=3 t=0.')
  let nums
  try { nums = JSON.parse(match[1]) } catch { throw new Error('nums must be a JSON array of integers.') }
  if (!Array.isArray(nums) || nums.length < 1) throw new Error('nums must contain at least one integer.')
  if (!nums.every(value => Number.isInteger(value) && Math.abs(value) <= 1e9)) {
    throw new Error('Each nums value must be an integer between -10^9 and 10^9.')
  }
  const k = Number(match[2])
  const t = Number(match[3])
  if (t > 1e9) throw new Error('t must be at most 10^9.')
  return { nums, k, t }
}

export function buildTrace({ nums, k, t }) {
  const frames = []
  const window = [] // indices within distance k, oldest first
  const push = fields => frames.push({ nums, k, t, window: [...window], ...fields })

  push({ phase: 'start', i: -1, j: null, diff: null, removed: null, activeLine: 2, compare: null,
    why: `We do this step and repeat it until a pair within distance ${k} and value gap ${t} is found, or the array runs out.${t < 0 ? ` Here t = ${t} is negative, so no pair can qualify.` : ''}`,
    message: t < 0 ? `t = ${t} is negative, so no pair can qualify. Return false.` : `Check every pair within distance ${k} whose values differ by at most ${t}.` })
  if (t < 0) {
    push({ phase: 'done', i: -1, j: null, diff: null, removed: null, activeLine: 2, compare: null,
      why: `The function stops here because t = ${t} is negative, and a value gap can never be below zero, so no pair can qualify.`,
      message: 'Return false.' })
    return { input: { nums, k, t }, result: false, frames }
  }

  for (let i = 0; i < nums.length; i++) {
    push({ phase: 'loop', i, j: null, diff: null, removed: null, activeLine: 4, compare: null,
      why: `Take index ${i} with value ${nums[i]}. Before any old index is dropped, the window holds ${window.length} earlier index(es); only these can pair with index ${i}.`,
      message: `Index ${i}: value ${nums[i]}. The window holds ${window.length} earlier index(es).` })
    if (i > k) {
      const removed = window.shift()
      push({ phase: 'remove', i, j: null, diff: null, removed, activeLine: 5,
        compare: { left: { label: 'Index i', value: i }, right: { label: 'k', value: k }, op: '>', verdict: `So index ${removed} is too far away and leaves the window.` },
        why: `Index ${removed} is more than k = ${k} positions before ${i}, so no later index can pair with it. Drop it to keep the window at most k long.`,
        message: `Index ${removed} is more than k = ${k} away from ${i}. Remove it.` })
    }
    for (const j of window) {
      const diff = Math.abs(nums[i] - nums[j])
      if (diff <= t) {
        push({ phase: 'match', i, j, diff, removed: null, activeLine: 7,
          compare: { left: { label: `|nums[${i}] − nums[${j}]|`, value: diff }, right: { label: 't', value: t }, op: '<=', verdict: 'Both checks pass, so this pair qualifies.' },
          why: `The loop stops here because indices ${j} and ${i} are ${i - j} apart (within k = ${k}) and their values differ by ${diff} (within t = ${t}). The answer is true.`,
          message: `|${nums[i]} − ${nums[j]}| = ${diff} ≤ ${t} at indices ${j} and ${i} (distance ${i - j} ≤ ${k}). Return true.` })
        return { input: { nums, k, t }, result: true, frames }
      }
      push({ phase: 'scan', i, j, diff, removed: null, activeLine: 7,
        compare: { left: { label: `|nums[${i}] − nums[${j}]|`, value: diff }, right: { label: 't', value: t }, op: '>', verdict: 'Too far in value, so this pair does not qualify. Keep scanning.' },
        why: `Compare index ${i} with the window index ${j}. Their values differ by ${diff}, which is more than t = ${t}, so this pair fails the value check.`,
        message: `|${nums[i]} − ${nums[j]}| = ${diff} > ${t}, keep scanning.` })
    }
    window.push(i)
    push({ phase: 'add', i, j: null, diff: null, removed: null, activeLine: 8, compare: null,
      why: `No index in the window matched index ${i}, so add it. Later positions may still be within k of ${i}.`,
      message: `Add index ${i} to the window.` })
  }

  push({ phase: 'done', i: nums.length, j: null, diff: null, removed: null, activeLine: 9, compare: null,
    why: `The loop stops here because every index has been checked and no pair within distance k has a value gap of at most t. The answer is false.`,
    message: 'No qualifying pair. Return false.' })
  return { input: { nums, k, t }, result: false, frames }
}

export const code = [
  'FUNCTION containsNearbyAlmostDuplicate(nums, k, t)',
  '  IF t < 0 THEN RETURN false',
  '  window ← empty list of indices',
  '  FOR i ← 0 TO length(nums) − 1',
  '    IF i > k THEN REMOVE index i − k − 1 FROM window',
  '    FOR EACH j IN window',
  '      IF |nums[i] − nums[j]| ≤ t THEN RETURN true',
  '    APPEND i TO window',
  '  RETURN false',
]

export const python = `def contains_nearby_almost_duplicate(nums, k, t):
    if t < 0:
        return False
    window = []
    for i in range(len(nums)):
        if i > k:
            window.remove(i - k - 1)
        for j in window:
            if abs(nums[i] - nums[j]) <= t:
                return True
        window.append(i)
    return False`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7, 6: 8, 7: 9, 8: 11, 9: 12 }
