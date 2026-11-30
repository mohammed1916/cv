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
  const push = fields => frames.push({ lo, hi, mid: null, result: null, values, compare: null, ...fields })

  push({ why: 'We halve the window and repeat until one index is left. The peak can be anywhere, so the window starts as the whole array.', phase: 'init', activeLine: 2, message: `Search window is indices 0 to ${hi}.` })
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    push({ why: `The window runs from ${lo} to ${hi}, so its midpoint is ${mid}. Testing there shows which way the peak lies.`, phase: 'probe', activeLine: 4, mid, message: `mid = ${mid}, value ${nums[mid]}.` })
    push({
      why: `The slope from nums[${mid}] to nums[${mid + 1}] decides the side. Here ${nums[mid]} ${nums[mid] < nums[mid + 1] ? 'rises to' : 'does not rise to'} ${nums[mid + 1]}.`, compare: { left: { label: `nums[${mid}]`, value: nums[mid] }, right: { label: `nums[${mid + 1}]`, value: nums[mid + 1] }, op: nums[mid] < nums[mid + 1] ? '<' : '>=', verdict: nums[mid] < nums[mid + 1] ? 'Rising, so a peak lies to the right.' : 'Not rising, so a peak is at mid or to its left.' }, phase: 'probe', activeLine: 5, mid,
      message: `Compare nums[${mid}] = ${nums[mid]} with nums[${mid + 1}] = ${nums[mid + 1]}.`,
    })
    if (nums[mid] < nums[mid + 1]) {
      lo = mid + 1
      push({ why: `The values rise from ${nums[mid]} to ${nums[mid + 1]}, so the array must turn down somewhere to the right. Move lo past mid to ${lo}.`, phase: 'climb', activeLine: 6, mid, message: `${nums[mid]} < ${nums[mid + 1]}: a peak lies to the right, so lo = ${lo}.` })
    } else {
      hi = mid
      push({ why: `The value at mid is not lower than its right neighbour, so mid can be a peak. Keep mid as the right end, hi = ${hi}.`, phase: 'descend', activeLine: 8, mid, message: `${nums[mid]} >= ${nums[mid + 1]}: a peak is at mid or left, so hi = ${hi}.` })
    }
  }
  push({ why: `The loop stops here because lo and hi are both ${lo}, so the window holds one index. That index is a peak.`, phase: 'done', activeLine: 9, mid: null, result: lo, message: `lo = hi = ${lo}: index ${lo} (value ${nums[lo]}) is a peak.` })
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
