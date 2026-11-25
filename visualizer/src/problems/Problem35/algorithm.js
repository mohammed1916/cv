// Binary search with a shrinking inclusive window [lo, hi]. When the window closes, lo is the
// insertion point: the index of the first value at least the target, or the length when none is.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the window to the whole list: lo = 0 and hi = last index.' },
  { id: 'calc_mid', label: 'Midpoint', description: 'Read the middle value of the current window.' },
  { id: 'found', label: 'Exact match', description: 'The middle value equals the target, so its index is the answer.' },
  { id: 'update_left', label: 'Move lo', description: 'The middle value is below the target, so every index up to mid can be discarded.' },
  { id: 'update_right', label: 'Move hi', description: 'The middle value is above the target, so mid and everything right of it can be discarded.' },
  { id: 'done', label: 'Insertion point', description: 'The window is empty; lo is the position where the target would be inserted.' },
]

// Input is a JSON object: {"nums": [...], "target": n}. Official-style limits: 1 to 10^4 distinct
// values in strictly increasing order, and values and target within plus or minus 10^4.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"nums": [1, 3, 5, 6], "target": 5}.')
  }
  if (!value || typeof value !== 'object' || !Array.isArray(value.nums)) throw new Error('"nums" must be an array of integers.')
  if (value.nums.length < 1) throw new Error('"nums" needs at least one value.')
  if (value.nums.length > 1e4) throw new Error('The problem allows at most 10^4 values.')
  if (!Number.isInteger(value.target) || Math.abs(value.target) > 1e4) throw new Error('"target" must be an integer between -10^4 and 10^4.')
  value.nums.forEach((item, index) => {
    if (!Number.isInteger(item) || Math.abs(item) > 1e4) throw new Error(`nums[${index}] must be an integer between -10^4 and 10^4.`)
    if (index > 0 && item <= value.nums[index - 1]) throw new Error('"nums" must be strictly increasing (sorted with no repeats).')
  })
  return { nums: [...value.nums], target: value.target }
}

export function buildTrace({ nums, target }) {
  const frames = []
  // Scalars are copied into each frame so a frame never shows a later window.
  const push = fields => frames.push({ lo: null, hi: null, mid: null, ...fields })
  let lo = 0
  let hi = nums.length - 1
  push({ phase: 'init', activeLine: 2, lo, hi, message: `Search ${nums.length} sorted values for ${target}.` })
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2)
    push({ phase: 'calc_mid', activeLine: 4, lo, hi, mid, message: `Midpoint ${mid} holds ${nums[mid]}.` })
    if (nums[mid] === target) {
      push({ phase: 'found', activeLine: 5, lo, hi, mid, result: mid, message: `${nums[mid]} equals ${target}, so return index ${mid}.` })
      return { input: { nums, target }, result: mid, frames }
    }
    if (nums[mid] < target) {
      lo = mid + 1
      push({ phase: 'update_left', activeLine: 6, lo, hi, mid, message: `${nums[mid]} < ${target}: lo moves to ${lo}.` })
    } else {
      hi = mid - 1
      push({ phase: 'update_right', activeLine: 7, lo, hi, mid, message: `${nums[mid]} > ${target}: hi moves to ${hi}.` })
    }
  }
  push({ phase: 'done', activeLine: 8, lo, hi, mid: null, result: lo, message: `Window is empty. Insert ${target} at index ${lo}.` })
  return { input: { nums, target }, result: lo, frames }
}

export const code = [
  'FUNCTION searchInsert(nums, target)',
  '  lo ← 0, hi ← length(nums) - 1',
  '  WHILE lo ≤ hi',
  '    mid ← floor((lo + hi) / 2)',
  '    IF nums[mid] = target THEN RETURN mid',
  '    IF nums[mid] < target THEN lo ← mid + 1',
  '    ELSE hi ← mid - 1',
  '  RETURN lo',
]

export const python = `def search_insert(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return lo`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 10, 8: 11 }
