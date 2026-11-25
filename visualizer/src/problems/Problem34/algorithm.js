// Two binary searches over a sorted list: the first finds the leftmost index whose value is at least
// the target, the second finds the rightmost index whose value is at most the target.

// Visual limit (not a solver limit): the scene draws every value, so the trace view caps the list length.
export const VISUAL_LIMIT = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the left-boundary window to the whole list.' },
  { id: 'first_mid', label: 'Left: midpoint', description: 'Read the middle value of the window for the left boundary.' },
  { id: 'first_move', label: 'Left: move bound', description: 'A value below the target means the first position lies to the right; otherwise it lies at or left of the midpoint.' },
  { id: 'first_found', label: 'Left found', description: 'The window has closed, so the left boundary is fixed.' },
  { id: 'last_start', label: 'Right: start', description: 'Search the right boundary from the first position to the end of the list.' },
  { id: 'last_mid', label: 'Right: midpoint', description: 'Read the middle value of the window for the right boundary.' },
  { id: 'last_move', label: 'Right: move bound', description: 'A value at most the target means the last position lies to the right of the midpoint.' },
  { id: 'done', label: 'Complete', description: 'Return the range, or [-1, -1] when the target does not occur.' },
]

// Input is a JSON object: {"nums": [...], "target": n}. The list must be sorted in non-decreasing order.
// Official-style limits: 0 to 10^5 values, each value and the target within plus or minus 10^9.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"nums": [5, 7, 7, 8], "target": 8}.')
  }
  if (!value || typeof value !== 'object' || !Array.isArray(value.nums)) throw new Error('"nums" must be an array of integers.')
  if (!Number.isInteger(value.target) || Math.abs(value.target) > 1e9) throw new Error('"target" must be an integer between -10^9 and 10^9.')
  if (value.nums.length > 1e5) throw new Error('The problem allows at most 10^5 values.')
  value.nums.forEach((item, index) => {
    if (!Number.isInteger(item) || Math.abs(item) > 1e9) throw new Error(`nums[${index}] must be an integer between -10^9 and 10^9.`)
    if (index > 0 && item < value.nums[index - 1]) throw new Error('"nums" must be sorted in non-decreasing order.')
  })
  if (value.nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: this view draws up to ${VISUAL_LIMIT} values. The official limit is 10^5.`)
  return { nums: [...value.nums], target: value.target }
}

export function buildTrace({ nums, target }) {
  const frames = []
  const n = nums.length
  let first = null
  let last = null
  // Each frame copies the scalar state it needs, so seeking backward never depends on later frames.
  const push = fields => frames.push({ lo: null, hi: null, mid: null, first, last, ...fields })

  let lo = 0
  let hi = n
  push({ phase: 'init', activeLine: 2, lo, hi, message: `Search ${n} values for ${target}. Left-boundary window is [0, ${n}).` })
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    push({ phase: 'first_mid', activeLine: 4, lo, hi, mid, message: `Midpoint ${mid} holds ${nums[mid]}.` })
    let note
    if (nums[mid] < target) {
      lo = mid + 1
      note = `${nums[mid]} < ${target}, so the first ${target} is right of index ${mid}.`
    } else {
      hi = mid
      note = `${nums[mid]} >= ${target}, so the first ${target} is at or left of index ${mid}.`
    }
    push({ phase: 'first_move', activeLine: 5, lo, hi, mid, message: note })
  }

  const start = lo
  const absent = start === n || nums[start] !== target
  first = absent ? null : start
  push({ phase: 'first_found', activeLine: 6, lo, hi,
    message: absent ? `Candidate ${start} does not hold ${target}.` : `First position is ${start}.` })
  if (absent) {
    push({ phase: 'done', activeLine: 7, lo, hi, message: `${target} is absent, so the answer is [-1, -1].` })
    return { input: { nums, target }, result: [-1, -1], frames }
  }

  lo = start
  hi = n
  push({ phase: 'last_start', activeLine: 8, lo, hi, message: `Right-boundary window is [${lo}, ${hi}).` })
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    push({ phase: 'last_mid', activeLine: 10, lo, hi, mid, message: `Midpoint ${mid} holds ${nums[mid]}.` })
    let note
    if (nums[mid] <= target) {
      lo = mid + 1
      note = `${nums[mid]} <= ${target}, so the last ${target} is right of index ${mid}.`
    } else {
      hi = mid
      note = `${nums[mid]} > ${target}, so the last ${target} is left of index ${mid}.`
    }
    push({ phase: 'last_move', activeLine: 11, lo, hi, mid, message: note })
  }

  last = lo - 1
  push({ phase: 'done', activeLine: 12, lo, hi, message: `Last position is ${last}. Answer [${first}, ${last}].` })
  return { input: { nums, target }, result: [first, last], frames }
}

export const code = [
  'FUNCTION searchRange(nums, target)',
  '  lo ← 0, hi ← length(nums)',
  '  WHILE lo < hi',
  '    mid ← floor((lo + hi) / 2)',
  '    IF nums[mid] < target THEN lo ← mid + 1 ELSE hi ← mid',
  '  first ← lo',
  '  IF first = length(nums) OR nums[first] ≠ target THEN RETURN [-1, -1]',
  '  lo ← first, hi ← length(nums)',
  '  WHILE lo < hi',
  '    mid ← floor((lo + hi) / 2)',
  '    IF nums[mid] ≤ target THEN lo ← mid + 1 ELSE hi ← mid',
  '  RETURN [first, lo - 1]',
]

export const python = `def search_range(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    first = lo
    if first == len(nums) or nums[first] != target:
        return [-1, -1]
    lo, hi = first, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] <= target:
            lo = mid + 1
        else:
            hi = mid
    return [first, lo - 1]`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 9, 7: 10, 8: 12, 9: 13, 10: 14, 11: 15, 12: 19 }
