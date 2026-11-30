// Search in a rotated sorted array: binary search where each step first finds the sorted half,
// then checks whether the target lies inside that half's value range.

export const phases = [
  { id: 'init', label: 'Start window', description: 'Set lo to the first index and hi to the last index.' },
  { id: 'check_loop', label: 'Window valid?', description: 'Continue while lo ≤ hi: the search window still holds indices.' },
  { id: 'calc_mid', label: 'Middle index', description: 'Compute mid = floor((lo + hi) / 2) and read nums[mid].' },
  { id: 'found', label: 'Target found', description: 'nums[mid] equals the target, so return mid.' },
  { id: 'check_left_range', label: 'Check left half', description: 'If the left half is sorted, test whether the target lies in its value range.' },
  { id: 'move_hi', label: 'Search left', description: 'Keep the left side: move hi to mid − 1.' },
  { id: 'move_lo', label: 'Search right', description: 'Keep the right side: move lo to mid + 1.' },
  { id: 'check_right_range', label: 'Check right half', description: 'Otherwise the right half is sorted; test whether the target lies in its value range.' },
  { id: 'not_found', label: 'Not found', description: 'The window is empty, so the target is absent. Return -1.' },
]

// Official constraints: distinct integers, length 1 to 5000, values and target in [-10^4, 10^4].
// Visual limit (labelled): this view shows at most 14 values as individual cells.
const VISUAL_MAX_LENGTH = 14

export function parseInput(text) {
  const obj = typeof text === 'string' ? JSON.parse(text) : text
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('Use an object with nums and target.')
  const { nums, target } = obj
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 5000) throw new Error('nums must be an array of 1 to 5000 integers.')
  if (!nums.every(value => Number.isInteger(value) && value >= -10000 && value <= 10000)) throw new Error('Each value in nums must be an integer from -10000 to 10000.')
  if (new Set(nums).size !== nums.length) throw new Error('The values in nums must be distinct.')
  if (!Number.isInteger(target) || target < -10000 || target > 10000) throw new Error('target must be an integer from -10000 to 10000.')
  if (nums.length > VISUAL_MAX_LENGTH) throw new Error(`Visual limit: this view shows at most ${VISUAL_MAX_LENGTH} values.`)
  return { nums: [...nums], target }
}

// One plain sentence per frame, and the two values each comparison frame checks.
const whyFor = frame => {
  switch (frame.phase) {
    case 'init': return 'The search starts with the whole array as its window.'
    case 'check_loop': return 'The search continues only while the window holds at least one index.'
    case 'calc_mid': return 'The middle index splits the window, and its value decides which half is sorted.'
    case 'found': return 'The middle value equals the target, so its index is the answer.'
    case 'check_left_range': return frame.activeLine === 6 ? 'Comparing the window ends shows whether the left half is sorted.' : 'The target is tested against the value range of the sorted left half.'
    case 'move_hi': return 'The target cannot lie past mid in this direction, so hi moves left of mid.'
    case 'move_lo': return 'The target cannot lie before mid in this direction, so lo moves right of mid.'
    case 'check_right_range': return 'The right half is sorted, so the target is tested against its value range.'
    case 'not_found': return 'The window is empty, so the target is not in the array.'
    default: return ''
  }
}
const compareFor = (frame, nums) => {
  const { phase, activeLine, lo, hi, mid, target } = frame
  if (phase === 'check_loop') return { left: { label: 'lo', value: lo }, right: { label: 'hi', value: hi }, op: '≤', verdict: lo <= hi ? 'The window still holds indices.' : 'The window is empty.' }
  if (phase === 'found') return { left: { label: 'nums[mid]', value: nums[mid] }, right: { label: 'target', value: target }, op: '=', verdict: 'The values match.' }
  if (phase === 'check_left_range' && activeLine === 6) return { left: { label: 'nums[lo]', value: nums[lo] }, right: { label: 'nums[mid]', value: nums[mid] }, op: '≤', verdict: nums[lo] <= nums[mid] ? 'The left half is sorted.' : 'The right half is sorted.' }
  if (phase === 'check_left_range' && activeLine === 7) return { left: { label: 'target', value: target }, right: { label: 'nums[mid]', value: nums[mid] }, op: '<', verdict: frame.inRange ? 'The target lies in the left range.' : 'The target lies outside the left range.' }
  if (phase === 'check_right_range' && activeLine === 10) return { left: { label: 'target', value: target }, right: { label: 'nums[hi]', value: nums[hi] }, op: '≤', verdict: frame.inRange ? 'The target lies in the right range.' : 'The target lies outside the right range.' }
  return null
}

export function buildTrace(parsed) {
  const { nums, target } = parsed
  const frames = []
  let lo = 0
  let hi = nums.length - 1
  let result = null
  // Every frame copies the window at the moment of the step, so seeking never needs a later step.
  const emit = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message,
    why: null, compare: null,
    lo, hi, mid: -1, midValue: null, half: null, inRange: null, found: false,
    result, target,
    ...extra,
  })

  emit('init', 2, `lo = 0 and hi = ${hi}. Target ${target}.`, { lo, hi })
  while (lo <= hi) {
    emit('check_loop', 3, `lo = ${lo} ≤ hi = ${hi}? The window still holds indices.`, { lo, hi })
    const mid = Math.floor((lo + hi) / 2)
    emit('calc_mid', 4, `mid = (${lo} + ${hi}) // 2 = ${mid}; nums[${mid}] = ${nums[mid]}.`, { lo, hi, mid, midValue: nums[mid] })
    if (nums[mid] === target) {
      result = mid
      emit('found', 5, `nums[${mid}] = ${target}: found at index ${mid}.`, { lo, hi, mid, midValue: nums[mid], found: true, result })
      break
    }
    const leftSorted = nums[lo] <= nums[mid]
    emit('check_left_range', 6, leftSorted
      ? `nums[${lo}] = ${nums[lo]} ≤ nums[${mid}] = ${nums[mid]}: the left half is sorted.`
      : `nums[${lo}] = ${nums[lo]} > nums[${mid}] = ${nums[mid]}: the right half is sorted.`,
    { lo, hi, mid, midValue: nums[mid], half: leftSorted ? 'left' : 'right' })
    if (leftSorted) {
      const inLeft = nums[lo] <= target && target < nums[mid]
      emit('check_left_range', 7, `Is ${target} in the sorted left range [${nums[lo]}, ${nums[mid]})? ${inLeft ? 'Yes.' : 'No.'}`,
        { lo, hi, mid, midValue: nums[mid], half: 'left', inRange: inLeft })
      if (inLeft) {
        hi = mid - 1
        emit('move_hi', 7, `Target is in the left range: hi = ${mid} − 1 = ${hi}.`, { lo, hi, mid, midValue: nums[mid], half: 'left', inRange: true })
      } else {
        lo = mid + 1
        emit('move_lo', 8, `Target is outside the left range: lo = ${mid} + 1 = ${lo}.`, { lo, hi, mid, midValue: nums[mid], half: 'left', inRange: false })
      }
    } else {
      const inRight = nums[mid] < target && target <= nums[hi]
      emit('check_right_range', 9, `The right half [${mid}..${hi}] is sorted.`, { lo, hi, mid, midValue: nums[mid], half: 'right' })
      emit('check_right_range', 10, `Is ${target} in the sorted right range (${nums[mid]}, ${nums[hi]}]? ${inRight ? 'Yes.' : 'No.'}`,
        { lo, hi, mid, midValue: nums[mid], half: 'right', inRange: inRight })
      if (inRight) {
        lo = mid + 1
        emit('move_lo', 10, `Target is in the right range: lo = ${mid} + 1 = ${lo}.`, { lo, hi, mid, midValue: nums[mid], half: 'right', inRange: true })
      } else {
        hi = mid - 1
        emit('move_hi', 11, `Target is outside the right range: hi = ${mid} − 1 = ${hi}.`, { lo, hi, mid, midValue: nums[mid], half: 'right', inRange: false })
      }
    }
  }
  if (result === null) {
    result = -1
    emit('not_found', 12, `The window is empty (lo > hi), so ${target} is absent. Return -1.`, { lo, hi, result })
  }
  const annotated = frames.map(frame => ({ ...frame, why: whyFor(frame), compare: compareFor(frame, nums) }))
  return { input: parsed, result, frames: annotated }
}

export const code = [
  'search(nums, target):',
  '  lo ← 0, hi ← length(nums) − 1',
  '  while lo ≤ hi:',
  '    mid ← floor((lo + hi) / 2)',
  '    if nums[mid] = target then return mid',
  '    if nums[lo] ≤ nums[mid]:  // left half is sorted',
  '      if nums[lo] ≤ target < nums[mid] then hi ← mid − 1',
  '      else lo ← mid + 1',
  '    else:  // right half is sorted',
  '      if nums[mid] < target ≤ nums[hi] then lo ← mid + 1',
  '      else hi ← mid − 1',
  '  return −1',
]

export const python = `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 11, 9: 12, 10: 13, 11: 16, 12: 17 }
