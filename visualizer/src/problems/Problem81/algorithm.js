// Binary search on a rotated sorted array that may contain duplicates.
// Input is one JSON object: {"nums": [...], "target": n}.
// Official constraints (checked by parseInput): 1 <= nums.length <= 5000, integers -10000..10000,
// nums is a non-decreasing array rotated at some pivot, target is an integer -10000..10000.
// Visual limit (labelled, not a solver limit): the scene shows at most 20 values.

export const OFFICIAL_MAX_LENGTH = 5000
export const VISUAL_LIMIT = 20
const VALUE_LIMIT = 10000

export const phases = [
  { id: 'init', label: 'Start', description: 'Set lo and hi to the whole array.' },
  { id: 'check_loop', label: 'Check window', description: 'Keep searching while lo is at most hi.' },
  { id: 'calc_mid', label: 'Midpoint', description: 'Take the midpoint of the current window and compare it with the target.' },
  { id: 'found', label: 'Found', description: 'nums[mid] equals the target, so the answer is true.' },
  { id: 'handle_duplicates', label: 'Shrink duplicates', description: 'Equal values at both ends and the midpoint hide which half is sorted, so drop one value from each end.' },
  { id: 'left_sorted', label: 'Left half sorted', description: 'nums[lo] <= nums[mid], so the left half is in order.' },
  { id: 'right_sorted', label: 'Right half sorted', description: 'nums[lo] > nums[mid], so the right half is in order.' },
  { id: 'move_hi', label: 'Move hi', description: 'Discard the right side of the window, ending at mid - 1.' },
  { id: 'move_lo', label: 'Move lo', description: 'Discard the left side of the window, starting at mid + 1.' },
  { id: 'not_found', label: 'Not found', description: 'The window is empty, so the target is absent.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object, for example {"nums":[4,5,6,0,1,2],"target":0}.')
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Input must be an object with nums and target.')
  const { nums, target } = parsed
  if (!Array.isArray(nums) || nums.length === 0) throw new Error('nums must be a non-empty array.')
  if (nums.length > OFFICIAL_MAX_LENGTH) throw new Error(`nums may have at most ${OFFICIAL_MAX_LENGTH} values.`)
  if (nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: the scene shows at most ${VISUAL_LIMIT} values.`)
  if (!nums.every(value => Number.isInteger(value) && Math.abs(value) <= VALUE_LIMIT)) {
    throw new Error(`Every value in nums must be an integer from -${VALUE_LIMIT} to ${VALUE_LIMIT}.`)
  }
  if (!Number.isInteger(target) || Math.abs(target) > VALUE_LIMIT) {
    throw new Error(`target must be an integer from -${VALUE_LIMIT} to ${VALUE_LIMIT}.`)
  }
  const descents = nums.filter((value, index) => index > 0 && value < nums[index - 1]).length
  if (descents > 1 || (descents === 1 && nums[nums.length - 1] > nums[0])) {
    throw new Error('nums must be a non-decreasing array rotated at one pivot.')
  }
  return { nums: [...nums], target }
}

export function buildTrace(parsed) {
  const { nums, target } = parsed
  const frames = []
  // Spoken reason for each pseudocode line.
  const WHY = {
    2: 'The window starts as the whole array, so both ends are set first.',
    3: 'The search continues only while the window still has a value.',
    4: 'The middle value decides which half is sorted.',
    5: 'When the middle equals the target, the search is finished.',
    7: 'When both ends equal the middle, the sorted half cannot be identified, so both ends shrink.',
    8: 'If the left end is not above the middle, the left half is in order.',
    9: 'A sorted half that contains the target is the only place to keep searching.',
    10: 'Otherwise the right half must be the sorted one.',
    11: 'Keep the sorted right half only when the target falls inside its range.',
    12: 'An empty window means the target is not in the array.',
  }
  const emit = fields => frames.push({ lo: 0, hi: 0, mid: -1, result: null, sortedHalf: null, why: WHY[fields.activeLine] ?? null, compare: null, ...fields, nums: [...nums], target })

  let lo = 0
  let hi = nums.length - 1
  emit({ phase: 'init', activeLine: 2, lo, hi, message: `Start with lo = ${lo} and hi = ${hi}. Target = ${target}.` })

  while (lo <= hi) {
    emit({ phase: 'check_loop', activeLine: 3, why: `lo = ${lo} and hi = ${hi} still leave at least one value unchecked.`, compare: { left: { label: 'Window low', value: lo }, right: { label: 'Window high', value: hi }, op: '<=', verdict: 'Window is not empty.' }, lo, hi, message: `lo = ${lo} ≤ hi = ${hi}, so the window is not empty.` })

    const mid = Math.floor((lo + hi) / 2)
    emit({ phase: 'calc_mid', activeLine: 4, why: `The midpoint ${mid} splits the window at ${nums[mid]}, which decides which half can be trusted.`, compare: { left: { label: 'nums[mid]', value: nums[mid] }, right: { label: 'Target', value: target }, op: nums[mid] === target ? '=' : '≠', verdict: nums[mid] === target ? 'Equal, so the target is found.' : 'Not equal, so compare the halves.' }, lo, hi, mid, message: `mid = ⌊(${lo} + ${hi}) / 2⌋ = ${mid}, and nums[mid] = ${nums[mid]}.` })

    if (nums[mid] === target) {
      emit({ phase: 'found', activeLine: 5, compare: { left: { label: 'nums[mid]', value: nums[mid] }, right: { label: 'Target', value: target }, op: '=', verdict: 'Equal, so the target is found.' }, lo, hi, mid, result: true, message: `nums[${mid}] = ${nums[mid]} equals the target. Return true.` })
      return { input: parsed, result: true, frames }
    }

    if (nums[lo] === nums[mid] && nums[mid] === nums[hi]) {
      lo += 1
      hi -= 1
      emit({ phase: 'handle_duplicates', activeLine: 7, lo, hi, mid, why: `nums[lo], nums[mid] and nums[hi] are all ${nums[mid]}, so no half can be identified as sorted.`, compare: { left: { label: 'nums[lo]', value: nums[lo] }, right: { label: 'nums[mid]', value: nums[mid] }, op: '=', verdict: 'The ends match the middle, so shrink both ends.' },
        message: `nums[lo] = nums[mid] = nums[hi] = ${nums[mid]}. The ends cannot show which half is sorted, so shrink both ends: lo = ${lo}, hi = ${hi}.` })
      continue
    }

    if (nums[lo] <= nums[mid]) {
      emit({ phase: 'left_sorted', activeLine: 8, lo, hi, mid, sortedHalf: 'left', why: `nums[lo] = ${nums[lo]} is not above nums[mid] = ${nums[mid]}, so the left half is in order.`, compare: { left: { label: 'nums[lo]', value: nums[lo] }, right: { label: 'nums[mid]', value: nums[mid] }, op: nums[lo] <= nums[mid] ? '<=' : '>', verdict: nums[lo] <= nums[mid] ? 'Left end is not above the middle, so the left half is sorted.' : 'Left end is above the middle.' },
        message: `nums[lo] = ${nums[lo]} ≤ nums[mid] = ${nums[mid]}, so the left half [${lo}..${mid}] is sorted.` })
      if (nums[lo] <= target && target < nums[mid]) {
        hi = mid - 1
        emit({ phase: 'move_hi', activeLine: 9, lo, hi, mid, sortedHalf: 'left', why: `${nums[lo]} ≤ ${target} < ${nums[mid]} puts the target inside the sorted left half.`, compare: { left: { label: 'Target', value: target }, right: { label: 'nums[mid]', value: nums[mid] }, op: '<', verdict: 'Target is below the middle, so search the left half.' },
          message: `${nums[lo]} ≤ ${target} < ${nums[mid]}, so the target is in the sorted left half. hi = mid − 1 = ${hi}.` })
      } else {
        lo = mid + 1
        emit({ phase: 'move_lo', activeLine: 9, lo, hi, mid, sortedHalf: 'left', why: `${target} is outside [${nums[lo]}, ${nums[mid]}), so the left half cannot hold it.`, compare: { left: { label: 'Target', value: target }, right: { label: 'nums[mid]', value: nums[mid] }, op: '>=', verdict: 'Target is not in the sorted left half.' },
          message: `The target ${target} is not in the sorted left half. lo = mid + 1 = ${lo}.` })
      }
    } else {
      emit({ phase: 'right_sorted', activeLine: 10, lo, hi, mid, sortedHalf: 'right', why: `nums[lo] = ${nums[lo]} is above nums[mid] = ${nums[mid]}, so the right half is in order.`, compare: { left: { label: 'nums[lo]', value: nums[lo] }, right: { label: 'nums[mid]', value: nums[mid] }, op: '>', verdict: 'Left end is above the middle, so the right half is sorted.' },
        message: `nums[lo] = ${nums[lo]} > nums[mid] = ${nums[mid]}, so the right half [${mid}..${hi}] is sorted.` })
      if (nums[mid] < target && target <= nums[hi]) {
        lo = mid + 1
        emit({ phase: 'move_lo', activeLine: 11, lo, hi, mid, sortedHalf: 'right', why: `${nums[mid]} < ${target} ≤ ${nums[hi]} puts the target inside the sorted right half.`, compare: { left: { label: 'nums[mid]', value: nums[mid] }, right: { label: 'Target', value: target }, op: '<', verdict: 'Target is above the middle, so search the right half.' },
          message: `${nums[mid]} < ${target} ≤ ${nums[hi]}, so the target is in the sorted right half. lo = mid + 1 = ${lo}.` })
      } else {
        hi = mid - 1
        emit({ phase: 'move_hi', activeLine: 11, lo, hi, mid, sortedHalf: 'right', why: `${target} is outside (${nums[mid]}, ${nums[hi]}], so the right half cannot hold it.`, compare: { left: { label: 'Target', value: target }, right: { label: 'nums[hi]', value: nums[hi] }, op: '>', verdict: 'Target is above the right half, so search the left side.' },
          message: `The target ${target} is not in the sorted right half. hi = mid − 1 = ${hi}.` })
      }
    }
  }

  emit({ phase: 'not_found', activeLine: 12, lo, hi, mid: -1, result: false, why: `lo = ${lo} has passed hi = ${hi}, so no window remains to hold ${target}.`, compare: { left: { label: 'Window low', value: lo }, right: { label: 'Window high', value: hi }, op: '>', verdict: 'Window is empty, so the target is absent.' },
    message: `lo = ${lo} > hi = ${hi}, so the target ${target} is absent. Return false.` })
  return { input: parsed, result: false, frames }
}

export const code = [
  'FUNCTION search(nums, target)',
  '  lo ← 0; hi ← length(nums) − 1',
  '  WHILE lo ≤ hi',
  '    mid ← floor((lo + hi) / 2)',
  '    IF nums[mid] = target THEN RETURN true',
  '    IF nums[lo] = nums[mid] = nums[hi] THEN',
  '      lo ← lo + 1; hi ← hi − 1',
  '    ELSE IF nums[lo] ≤ nums[mid] THEN   (left half is sorted)',
  '      IF nums[lo] ≤ target < nums[mid] THEN hi ← mid − 1 ELSE lo ← mid + 1',
  '    ELSE   (right half is sorted)',
  '      IF nums[mid] < target ≤ nums[hi] THEN lo ← mid + 1 ELSE hi ← mid − 1',
  '  RETURN false',
]

export const python = `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return True
        if nums[lo] == nums[mid] == nums[hi]:
            lo += 1
            hi -= 1
        elif nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return False`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 10, 9: 11, 10: 15, 11: 16, 12: 20 }
