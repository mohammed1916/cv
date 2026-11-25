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
    ...fields,
  })

  push({ phase: 'start', i: -1, value: null, match: null, removed: null, activeLine: 2,
    message: `Empty window; at most ${k} index(es) may be held.` })

  for (let i = 0; i < nums.length; i++) {
    const value = nums[i]
    push({ phase: 'loop', i, value, match: null, removed: null, activeLine: 3,
      message: `Index ${i}: value ${value}.` })
    const match = window.find(j => nums[j] === value)
    push({ phase: 'check', i, value, match: match ?? null, removed: null, activeLine: 4,
      message: match === undefined
        ? `No index in the window holds ${value}.`
        : `Index ${match} already holds ${value}, and ${i} - ${match} <= ${k}.` })
    if (match !== undefined) {
      push({ phase: 'match', i, value, match, removed: null, activeLine: 4,
        message: `Duplicate ${value} at indices ${match} and ${i}, distance ${i - match} <= ${k}. Return true.` })
      return { input: { nums, k }, result: true, frames }
    }
    window.push(i)
    push({ phase: 'add', i, value, match: null, removed: null, activeLine: 5,
      message: `Add index ${i} (value ${value}) to the window.` })
    if (window.length > k) {
      const removed = window.shift()
      push({ phase: 'slide', i, value, match: null, removed, activeLine: 7,
        message: `The window holds ${window.length + 1} indices, more than k = ${k}. Drop index ${removed}.` })
    } else {
      push({ phase: 'slide', i, value, match: null, removed: null, activeLine: 6,
        message: `The window holds ${window.length} index(es), which is within k = ${k}.` })
    }
  }

  push({ phase: 'done', i: nums.length, value: null, match: null, removed: null, activeLine: 8,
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
