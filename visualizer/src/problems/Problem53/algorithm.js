// Kadane's method: current is the best sum of a segment ending at the current index.
// If it has gone negative, a new segment starting here is better, so it restarts at zero.
// Visual limit (not a solver limit): the scene shows at most VISUAL_MAX_LENGTH values.
export const VISUAL_MAX_LENGTH = 30

export const phases = [
  { id: 'init', label: 'Start', description: 'Best starts at the first value; the running segment starts empty.' },
  { id: 'loop', label: 'Next value', description: 'Take the next value from the array.' },
  { id: 'check_cur', label: 'Current sum < 0?', description: 'A negative running sum would only shrink the next segment.' },
  { id: 'reset_cur', label: 'Restart', description: 'The running sum was negative, so a new segment starts at this value.' },
  { id: 'keep_cur', label: 'Extend', description: 'The running sum is not negative, so extend the segment.' },
  { id: 'add', label: 'Add value', description: 'Add the value to the running sum.' },
  { id: 'update_max', label: 'Update best', description: 'Keep the larger of the best sum and the running sum.' },
  { id: 'done', label: 'Complete', description: 'Return the best sum found.' },
]

// Official constraints: 1 <= nums.length <= 10^5 and -10^4 <= nums[i] <= 10^4.
// The visual limit is VISUAL_MAX_LENGTH values; the solver itself accepts any length.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of integers, for example [1, -2, 3].')
  }
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (nums.length < 1) throw new Error('nums must contain at least one value.')
  if (!nums.every(value => Number.isInteger(value) && value >= -10000 && value <= 10000)) {
    throw new Error('Every value must be an integer from -10000 to 10000.')
  }
  if (nums.length > VISUAL_MAX_LENGTH) throw new Error(`Visual limit: at most ${VISUAL_MAX_LENGTH} values.`)
  return nums
}

export function buildTrace(nums) {
  const frames = []
  let best = nums[0]
  let bestRange = [0, 0]
  let current = 0
  let segmentStart = 0

  const push = fields => frames.push({
    ...fields,
    best,
    bestRange: [...bestRange],
    current,
    segmentStart,
  })

  push({ phase: 'init', activeLine: 2, why: 'Start with the first value as the best sum, since the answer must use at least one value.', compare: null, index: -1, value: null, decision: null, message: `Set best = nums[0] = ${best} and current = 0.` })

  nums.forEach((value, index) => {
    push({ phase: 'loop', activeLine: 3, why: 'Read the next value, because each value can extend or restart the running segment.', compare: null, index, value, decision: null, message: `Take nums[${index}] = ${value}.` })

    if (current < 0) {
      push({ phase: 'check_cur', activeLine: 4, why: 'Check whether the running sum is negative, because a negative sum would only shrink the next segment.', compare: { left: { label: 'current', value: current }, right: { label: 'Zero', value: 0 }, op: current < 0 ? '<' : '>=', verdict: current < 0 ? 'Negative, so restart.' : 'Not negative, so extend.' }, index, value, decision: null, message: `current is ${current}, which is negative.` })
      current = 0
      segmentStart = index
      push({ phase: 'reset_cur', activeLine: 4, why: 'A negative running sum would only hurt, so a new segment starts at this value.', compare: null, index, value, decision: 'restart', message: `Restart: current becomes 0 and the new segment starts at index ${index}.` })
    } else {
      push({ phase: 'check_cur', activeLine: 4, why: 'Check whether the running sum is negative, because a negative sum would only shrink the next segment.', compare: { left: { label: 'current', value: current }, right: { label: 'Zero', value: 0 }, op: current < 0 ? '<' : '>=', verdict: current < 0 ? 'Negative, so restart.' : 'Not negative, so extend.' }, index, value, decision: null, message: `current is ${current}, which is not negative.` })
      push({ phase: 'keep_cur', activeLine: 4, why: 'A running sum that is not negative helps the next value, so the segment continues.', compare: null, index, value, decision: 'extend', message: `Extend: keep the segment that starts at index ${segmentStart}.` })
    }

    current += value
    push({ phase: 'add', activeLine: 5, why: 'Add the value to the running segment sum before comparing it with the best sum.', compare: null, index, value, decision: null, message: `current = ${current} after adding ${value}.` })

    const improved = current > best
    if (improved) {
      best = current
      bestRange = [segmentStart, index]
    }
    push({ phase: 'update_max', activeLine: 6, why: 'Compare the running sum with the best sum and keep the larger one.', compare: { left: { label: 'current', value: current }, right: { label: 'best', value: best }, op: improved ? '>' : '<=', verdict: improved ? 'Larger, so best is updated.' : 'Not larger, so best stays.' }, index, value, decision: improved ? 'improved' : 'kept', message: improved
      ? `best becomes ${best}, the segment nums[${segmentStart}..${index}].`
      : `best stays ${best}, because current ${current} is not larger.` })
  })

  push({ phase: 'done', activeLine: 7, why: 'All values were scanned, so the best segment sum is the answer.', compare: null, index: -1, value: null, decision: null, message: `Done. The best sum is ${best}.` })
  return { input: nums, result: best, frames }
}

export const code = [
  'FUNCTION maxSubArray(nums)',
  '  best ← nums[0]; current ← 0',
  '  FOR EACH n IN nums',
  '    IF current < 0 THEN current ← 0 ELSE keep current',
  '    current ← current + n',
  '    best ← max(best, current)',
  '  RETURN best',
]

export const python = `def max_sub_array(nums):
    best = nums[0]
    current = 0
    for n in nums:
        if current < 0:
            current = 0
        current += n
        best = max(best, current)
    return best`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7, 6: 8, 7: 9 }
