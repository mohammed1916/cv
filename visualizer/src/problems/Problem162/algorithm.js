// Binary search toward the higher neighbour: a peak always lies on the side that rises.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the search window to the whole array.' },
  { id: 'probe', label: 'Probe middle', description: 'Pick the middle index and read its value and its right neighbour.' },
  { id: 'climb', label: 'Climb right', description: 'The middle is lower than its right neighbour, so a peak lies strictly to the right.' },
  { id: 'descend', label: 'Stay left', description: 'The middle is not lower than its right neighbour, so a peak exists at mid or to its left.' },
  { id: 'done', label: 'Peak found', description: 'The window has one index left, and that index is a peak.' },
]

// Official constraints: 1 <= nums.length <= 1000, 32-bit integers, adjacent values differ.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of integers, for example [1,3,2].')
  }
  if (!Array.isArray(values)) throw new Error('Input must be a JSON array.')
  if (values.length < 1 || values.length > 1000) throw new Error('nums must have between 1 and 1000 values.')
  values.forEach((value, index) => {
    if (!Number.isInteger(value) || value < -(2 ** 31) || value > 2 ** 31 - 1) {
      throw new Error(`nums[${index}] must be a 32-bit integer.`)
    }
    if (index > 0 && values[index - 1] === value) throw new Error(`nums[${index - 1}] and nums[${index}] must differ.`)
  })
  return values
}

export function buildTrace(nums) {
  const frames = []
  const values = Object.freeze([...nums])
  let lo = 0
  let hi = nums.length - 1
  const push = fields => frames.push({ lo, hi, mid: null, result: null, values, ...fields })

  push({ phase: 'init', activeLine: 2, message: `Search window is indices 0 to ${hi}.` })
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    push({ phase: 'probe', activeLine: 4, mid, message: `mid = ${mid}, value ${nums[mid]}.` })
    push({
      phase: 'probe', activeLine: 5, mid,
      message: `Compare nums[${mid}] = ${nums[mid]} with nums[${mid + 1}] = ${nums[mid + 1]}.`,
    })
    if (nums[mid] < nums[mid + 1]) {
      lo = mid + 1
      push({ phase: 'climb', activeLine: 6, mid, message: `${nums[mid]} < ${nums[mid + 1]}: a peak lies to the right, so lo = ${lo}.` })
    } else {
      hi = mid
      push({ phase: 'descend', activeLine: 8, mid, message: `${nums[mid]} >= ${nums[mid + 1]}: a peak is at mid or left, so hi = ${hi}.` })
    }
  }
  push({ phase: 'done', activeLine: 9, mid: null, result: lo, message: `lo = hi = ${lo}: index ${lo} (value ${nums[lo]}) is a peak.` })
  return { input: values, result: lo, frames }
}

export const code = [
  'FUNCTION findPeakElement(nums)',
  '  lo ← 0, hi ← length(nums) − 1',
  '  WHILE lo < hi',
  '    mid ← floor((lo + hi) / 2)',
  '    IF nums[mid] < nums[mid + 1] THEN',
  '      lo ← mid + 1',
  '    ELSE',
  '      hi ← mid',
  '  RETURN lo',
]

export const python = `def find_peak_element(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`

// Pseudocode line -> Python line (the Python listing has the same nine lines).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
