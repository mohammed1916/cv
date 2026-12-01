// Two passes: a left-to-right pass finds the last index that is smaller than the running maximum (right end),
// and a right-to-left pass finds the first index that is larger than the running minimum (left end).

// Visual limit (not a solver limit): the trace stores a full copy of the array in every frame.
export const VISUAL_LENGTH_LIMIT = 200

export const phases = [
  { id: 'init', label: 'Start', description: 'Set n, start right at -1 (none found) and left at n (none found).' },
  { id: 'scan_right', label: 'Left-to-right pass', description: 'Track the running maximum. An element smaller than it must be sorted, so it moves the right end.' },
  { id: 'scan_left', label: 'Right-to-left pass', description: 'Track the running minimum. An element larger than it must be sorted, so it moves the left end.' },
  { id: 'found_bounds', label: 'Bounds found', description: 'Both passes are complete. The span from left to right is the subarray that needs sorting.' },
  { id: 'done', label: 'Complete', description: 'Return the span length, or 0 when the array is already sorted.' },
]

// Input is a JSON array of integers. Official bounds (checked against the local statement): 1 to 10^4 items,
// each within -10^5 to 10^5.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of integers, such as [2, 6, 4, 8].')
  }
  if (!Array.isArray(nums)) throw new Error('Input must be an array of integers.')
  if (nums.length < 1 || nums.length > 10000) throw new Error('The array must have between 1 and 10000 items.')
  nums.forEach((value, index) => {
    if (!Number.isInteger(value) || value < -100000 || value > 100000) {
      throw new Error(`Item ${index} must be an integer from -100000 to 100000.`)
    }
  })
  return nums
}

export function buildTrace(nums) {
  if (nums.length > VISUAL_LENGTH_LIMIT) {
    throw new Error(`Visual limit: at most ${VISUAL_LENGTH_LIMIT} items are traced. The two-pass method itself has no such limit.`)
  }
  const n = nums.length
  const frames = []
  let right = -1
  let left = n
  let maxSoFar = null
  let minSoFar = null
  const snapshot = (extra) => ({
    values: nums.slice(), right, left, maxSoFar, minSoFar, rightPass: null, leftPass: null,
    currentIndex: null, result: null, done: false, why: '', compare: null, ...extra,
  })

  frames.push(snapshot({ phase: 'init', activeLine: 2,
    why: `We do this step for each index and repeat it in two passes until the left and right ends are known, then stop and return the length. Start with n = ${n}: nothing is out of place yet, so right = -1 and left = ${n}.`,
    message: `Start with n = ${n}. right = -1 (nothing found yet), left = ${n} (nothing found yet).` }))
  frames.push(snapshot({ phase: 'scan_right', activeLine: 3,
    why: 'The first pass runs from left to right. Its running maximum starts at negative infinity, so the first element has nothing to be compared with.',
    message: 'Start the left-to-right pass. The running maximum begins at negative infinity.' }))

  for (let i = 0; i < n; i++) {
    const seen = i > 0 ? { from: 0, to: i - 1 } : null
    const less = maxSoFar !== null && nums[i] < maxSoFar
    frames.push(snapshot({
      phase: 'scan_right', activeLine: 5, currentIndex: i, rightPass: seen,
      compare: maxSoFar === null ? null : {
        left: { label: `nums[${i}]`, value: nums[i] },
        right: { label: 'Running max', value: maxSoFar },
        op: less ? '<' : '>=',
        verdict: less ? `Smaller than the maximum, so it must be sorted and right moves to ${i}.` : 'Not smaller than the maximum, so right does not move.',
      },
      why: maxSoFar === null
        ? `Index ${i} is the first element, so there is no running maximum to compare with yet. Nothing can be out of place here.`
        : `Index ${i} holds ${nums[i]}, and the running maximum of the earlier indexes is ${maxSoFar}. ${less ? 'The value is smaller, so it is out of place and right will move to this index.' : 'The value is not smaller, so it stays in order for now.'}`,
      message: `Index ${i}: ${nums[i]} ${maxSoFar === null ? 'has no running maximum yet' : less ? `is below the running maximum ${maxSoFar}` : `is not below the running maximum ${maxSoFar}`}.`,
    }))
    if (less) right = i
    maxSoFar = maxSoFar === null ? nums[i] : Math.max(maxSoFar, nums[i])
    frames.push(snapshot({
      phase: 'scan_right', activeLine: 6, currentIndex: i, rightPass: { from: 0, to: i },
      why: `The running maximum is updated to ${maxSoFar}, the largest value seen up to index ${i}.${less ? ` right is now ${right}.` : ''} The loop moves to the next index.`,
      message: `Running maximum is now ${maxSoFar}.${less ? ` right moves to ${right}.` : ''}`,
    }))
  }

  frames.push(snapshot({ phase: 'scan_left', activeLine: 7, rightPass: { from: 0, to: n - 1 },
    why: 'The left-to-right pass has finished, so the loop stops and right is fixed. The second pass starts at the right end and tracks the running minimum.',
    message: 'Start the right-to-left pass. The running minimum begins at positive infinity.' }))

  for (let i = n - 1; i >= 0; i--) {
    const seen = i < n - 1 ? { from: i + 1, to: n - 1 } : null
    const greater = minSoFar !== null && nums[i] > minSoFar
    frames.push(snapshot({
      phase: 'scan_left', activeLine: 9, currentIndex: i, rightPass: { from: 0, to: n - 1 }, leftPass: seen,
      compare: minSoFar === null ? null : {
        left: { label: `nums[${i}]`, value: nums[i] },
        right: { label: 'Running min', value: minSoFar },
        op: greater ? '>' : '<=',
        verdict: greater ? `Larger than the minimum, so it must be sorted and left moves to ${i}.` : 'Not larger than the minimum, so left does not move.',
      },
      why: minSoFar === null
        ? `Index ${i} is the last element, so there is no running minimum to compare with yet. Nothing can be out of place here.`
        : `Index ${i} holds ${nums[i]}, and the running minimum of the later indexes is ${minSoFar}. ${greater ? 'The value is larger, so it is out of place and left will move to this index.' : 'The value is not larger, so left does not move.'}`,
      message: `Index ${i}: ${nums[i]} ${minSoFar === null ? 'has no running minimum yet' : greater ? `is above the running minimum ${minSoFar}` : `is not above the running minimum ${minSoFar}`}.`,
    }))
    if (greater) left = i
    minSoFar = minSoFar === null ? nums[i] : Math.min(minSoFar, nums[i])
    frames.push(snapshot({
      phase: 'scan_left', activeLine: 10, currentIndex: i, rightPass: { from: 0, to: n - 1 }, leftPass: { from: i, to: n - 1 },
      why: `The running minimum is updated to ${minSoFar}, the smallest value seen from index ${i} onward.${greater ? ` left is now ${left}.` : ''} The loop moves to the next index to the left.`,
      message: `Running minimum is now ${minSoFar}.${greater ? ` left moves to ${left}.` : ''}`,
    }))
  }

  const result = right === -1 ? 0 : right - left + 1
  frames.push(snapshot({
    phase: 'found_bounds', activeLine: 11, rightPass: { from: 0, to: n - 1 }, leftPass: { from: 0, to: n - 1 },
    why: right === -1
      ? 'Both passes have stopped, and right is still -1. No value was ever smaller than the maximum before it, so the array is already sorted.'
      : `Both passes have stopped, so the bounds are fixed: left = ${left} and right = ${right}. Everything between them is the span that must be sorted.`,
    message: right === -1
      ? 'right is still -1, so no element was out of place. The array is already sorted.'
      : `Bounds found: left = ${left}, right = ${right}.`,
  }))
  frames.push(snapshot({
    phase: 'done', activeLine: right === -1 ? 11 : 12, rightPass: { from: 0, to: n - 1 }, leftPass: { from: 0, to: n - 1 },
    result, done: true,
    why: right === -1
      ? 'The check finds no unsorted span, so the function stops here and returns 0.'
      : `The function stops here and returns the span length right - left + 1 = ${result}.`,
    message: right === -1 ? 'Return 0.' : `Return right - left + 1 = ${result}.`,
  }))

  return { input: nums.slice(), result, frames }
}

export const code = [
  'FUNCTION shortestUnsorted(nums)',
  '  n ← length(nums), right ← -1, left ← n',
  '  maxSoFar ← -infinity',
  '  FOR i ← 0 TO n - 1',
  '    IF nums[i] < maxSoFar THEN right ← i',
  '    maxSoFar ← max(maxSoFar, nums[i])',
  '  minSoFar ← +infinity',
  '  FOR i ← n - 1 DOWN TO 0',
  '    IF nums[i] > minSoFar THEN left ← i',
  '    minSoFar ← min(minSoFar, nums[i])',
  '  IF right = -1 THEN RETURN 0',
  '  RETURN right - left + 1',
]

export const python = `def find_unsorted_subarray(nums):
    n = len(nums)
    right, left = -1, n
    max_so_far = float("-inf")
    for i in range(n):
        if nums[i] < max_so_far:
            right = i
        max_so_far = max(max_so_far, nums[i])
    min_so_far = float("inf")
    for i in range(n - 1, -1, -1):
        if nums[i] > min_so_far:
            left = i
        min_so_far = min(min_so_far, nums[i])
    if right == -1:
        return 0
    return right - left + 1`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 8, 7: 9, 8: 10, 9: 11, 10: 13, 11: 14, 12: 16 }
