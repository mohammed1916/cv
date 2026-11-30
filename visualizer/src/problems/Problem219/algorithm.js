// Sliding window of the last k values, kept as a set of indices.
// Official constraints (not verified against local-reference; from problem knowledge):
// 1 <= nums.length <= 10^5, -10^9 <= nums[i] <= 10^9, 0 <= k <= 10^5.

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with an empty window that may hold at most k indices.' },
  { id: 'loop', label: 'Next index', description: 'Look at nums[i], the value arriving at index i.' },
  { id: 'check', label: 'Check window', description: 'Is nums[i] already held by an index inside the window?' },
  { id: 'match', label: 'Duplicate found', description: 'An index inside the window holds the same value, so the answer is true.' },
  { id: 'add', label: 'Add index', description: 'Put index i into the window.' },
  { id: 'slide', label: 'Slide window', description: 'The window now holds k + 1 indices, so drop the oldest one, i - k.' },
  { id: 'done', label: 'Complete', description: 'No equal pair lies within distance k, so return false.' },
]

const TEXT = /^\s*(\[[^\]]*\])\s*k\s*=\s*(-?\d+)\s*$/

// Input text: a JSON array followed by k, for example  [1,2,1] k=1
export function parseInput(text) {
  const match = TEXT.exec(String(text ?? ''))
  if (!match) throw new Error('Use the form [a, b, c] k=<number>, for example [1,2,1] k=1.')
  let nums
  try { nums = JSON.parse(match[1]) } catch { throw new Error('nums must be a JSON array of integers.') }
  if (!Array.isArray(nums) || nums.length < 1) throw new Error('nums must contain at least one integer.')
  if (nums.length > 100000) throw new Error('nums may contain at most 100000 values.')
  if (!nums.every(value => Number.isInteger(value) && Math.abs(value) <= 1e9)) {
    throw new Error('Each nums value must be an integer between -10^9 and 10^9.')
  }
  const k = Number(match[2])
  if (k > 100000) throw new Error('k must be at most 100000.')
  return { nums, k }
}

export function buildTrace({ nums, k }) {
  const frames = []
  const window = [] // indices currently in the window, oldest first
  const push = fields => frames.push({
    nums,
    k,
    window: [...window],
    compare: null,
    ...fields,
  })

  push({ phase: 'start', i: -1, value: null, match: null, removed: null, activeLine: 2,
    why: `We walk the array and repeat one step: check the new value against the window, then add it and slide the window. This stops after the last index. Here the window is empty, and it may hold at most k = ${k} indices.`,
    message: `Empty window; at most ${k} index(es) may be held.` })

  for (let i = 0; i < nums.length; i++) {
    const value = nums[i]
    push({ phase: 'loop', i, value, match: null, removed: null, activeLine: 3,
      why: `Index ${i} is next, so its value is ${value}. Only indices from ${Math.max(0, i - k)} to ${i - 1} can still pair with it inside distance k.`,
      message: `Index ${i}: value ${value}.` })
    const match = window.find(j => nums[j] === value)
    const scanned = window.length
    push({ phase: 'check', i, value, match: match ?? null, removed: null, activeLine: 4,
      why: scanned === 0
        ? `The window is empty, so no earlier index can hold ${value}. Nothing to compare.`
        : match === undefined
          ? `The window holds indices ${window.join(', ')}. None of their values equals ${value}, so no duplicate is within distance ${k} yet.`
          : `Index ${match} is in the window and holds ${value}, the same as nums[${i}]. Their distance is ${i - match}, which is at most k = ${k}.`,
      compare: match === undefined ? null : {
        left: { label: `nums[${i}]`, value },
        right: { label: `nums[${match}]`, value: nums[match] },
        op: '=',
        verdict: 'Equal values within distance k, so the answer is true.',
      },
      message: match === undefined
        ? `No index in the window holds ${value}.`
        : `Index ${match} already holds ${value}, and ${i} - ${match} <= ${k}.` })
    if (match !== undefined) {
      push({ phase: 'match', i, value, match, removed: null, activeLine: 4,
        why: `The loop stops here because index ${i} found an equal value at index ${match}, and the distance ${i - match} is within k = ${k}. The answer is true, so no further index is read.`,
        message: `Duplicate ${value} at indices ${match} and ${i}, distance ${i - match} <= ${k}. Return true.` })
      return { input: { nums, k }, result: true, frames }
    }
    window.push(i)
    push({ phase: 'add', i, value, match: null, removed: null, activeLine: 5,
      why: `No duplicate was found, so index ${i} joins the window. Its value ${value} is now available to match later indices.`,
      message: `Add index ${i} (value ${value}) to the window.` })
    if (window.length > k) {
      const removed = window.shift()
      push({ phase: 'slide', i, value, match: null, removed, activeLine: 7,
        why: `The window now holds ${window.length} indices, which is more than k = ${k}. Index ${removed} is ${i - removed} steps behind index ${i}. The next index would be ${i + 1 - removed} steps away, more than k, so index ${removed} can never pair with a later index. It leaves the window.`,
        compare: { left: { label: 'Window size', value: window.length + 1 }, right: { label: 'k', value: k }, op: '>', verdict: 'Too large, so the oldest index is removed.' },
        message: `The window holds ${window.length + 1} indices, more than k = ${k}. Drop index ${removed}.` })
    } else {
      push({ phase: 'slide', i, value, match: null, removed: null, activeLine: 6,
        why: `The window holds ${window.length} index(es), which is not more than k = ${k}. Nothing is dropped, and the window keeps every index within distance k.`,
        compare: { left: { label: 'Window size', value: window.length }, right: { label: 'k', value: k }, op: '<=', verdict: 'Within k, so no index is removed.' },
        message: `The window holds ${window.length} index(es), which is within k = ${k}.` })
    }
  }

  push({ phase: 'done', i: nums.length, value: null, match: null, removed: null, activeLine: 8,
    why: `The loop stops here because every index from 0 to ${nums.length - 1} has been checked, and no two equal values were within distance k. The answer is false.`,
    message: 'No two equal values are within distance k. Return false.' })
  return { input: { nums, k }, result: false, frames }
}

export const code = [
  'FUNCTION containsNearbyDuplicate(nums, k)',
  '  window ← empty set of indices',
  '  FOR i ← 0 TO length(nums) − 1',
  '    IF some index j in window has nums[j] = nums[i] THEN RETURN true',
  '    ADD i TO window',
  '    IF size(window) > k THEN',
  '      REMOVE the oldest index, i − k, FROM window',
  '  RETURN false',
]

export const python = `def contains_nearby_duplicate(nums, k):
    window = []
    for i in range(len(nums)):
        if any(nums[j] == nums[i] for j in window):
            return True
        window.append(i)
        if len(window) > k:
            window.pop(0)
    return False`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 9 }
