// Track the three largest distinct values in one pass.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start with no first, second or third maximum.' },
  { id: 'scan', label: 'Read value', description: 'Take the next value from the array.' },
  { id: 'skip', label: 'Skip value', description: 'The value repeats a tracked maximum or is not larger than the third, so the top three do not change.' },
  { id: 'update_first', label: 'New first', description: 'The value beats the first maximum, so every tracked maximum moves down one rank.' },
  { id: 'update_second', label: 'New second', description: 'The value beats the second maximum, so the old second becomes third.' },
  { id: 'update_third', label: 'New third', description: 'The value beats the third maximum, so it replaces the third.' },
  { id: 'done', label: 'Complete', description: 'Return the third distinct maximum, or the maximum when fewer than three distinct values exist.' },
]

// Official constraints: 1 <= nums.length <= 10^4 and -2^31 <= nums[i] <= 2^31 - 1.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('nums must be a JSON array of integers, for example [3,2,1].')
  }
  if (!Array.isArray(nums) || nums.some(value => !Number.isInteger(value))) {
    throw new Error('nums must be a JSON array of integers, for example [3,2,1].')
  }
  if (nums.length < 1 || nums.length > 10000) throw new Error('nums must have between 1 and 10000 values.')
  const low = -(2 ** 31)
  const high = 2 ** 31 - 1
  if (nums.some(value => value < low || value > high)) throw new Error('Each value must fit in a signed 32-bit integer.')
  return nums
}

// Unrestricted solver (used by the tests as the reference behaviour of the algorithm).
export function solve(nums) {
  let first = null
  let second = null
  let third = null
  for (const num of nums) {
    if (num === first || num === second || num === third) continue
    if (first === null || num > first) {
      third = second; second = first; first = num
    } else if (second === null || num > second) {
      third = second; second = num
    } else if (third === null || num > third) {
      third = num
    }
  }
  return third === null ? first : third
}

export function buildTrace(nums) {
  const frames = []
  let first = null
  let second = null
  let third = null
  const push = fields => frames.push({ index: null, num: null, reason: null, ...fields, first, second, third })

  push({ phase: 'init', activeLine: 2, message: 'No maximum is tracked yet.' })

  nums.forEach((num, index) => {
    push({ phase: 'scan', index, num, activeLine: 3, message: `Read nums[${index}] = ${num}.` })

    if (num === first || num === second || num === third) {
      push({ phase: 'skip', index, num, activeLine: 4, reason: 'duplicate',
        message: `${num} is already one of the tracked maxima, so it is skipped.` })
      return
    }

    if (first === null || num > first) {
      third = second
      second = first
      first = num
      push({ phase: 'update_first', index, num, activeLine: 6,
        message: `${num} is a new first maximum. The old values move down one rank.` })
    } else if (second === null || num > second) {
      third = second
      second = num
      push({ phase: 'update_second', index, num, activeLine: 8,
        message: `${num} is a new second maximum. The old second becomes third.` })
    } else if (third === null || num > third) {
      third = num
      push({ phase: 'update_third', index, num, activeLine: 10, message: `${num} is a new third maximum.` })
    } else {
      push({ phase: 'skip', index, num, activeLine: 9, reason: 'small',
        message: `${num} is not larger than the third maximum, so nothing changes.` })
    }
  })

  if (third === null) {
    push({ phase: 'done', activeLine: 11, message: `Fewer than three distinct values. Return the maximum ${first}.` })
    return { input: nums, result: first, frames }
  }
  push({ phase: 'done', activeLine: 12, message: `Return the third distinct maximum, ${third}.` })
  return { input: nums, result: third, frames }
}

export const code = [
  'FUNCTION thirdMax(nums)',
  '  first, second, third ← null',
  '  FOR EACH num IN nums',
  '    IF num equals first, second or third THEN CONTINUE',
  '    IF first is null OR num > first THEN',
  '      third ← second; second ← first; first ← num',
  '    ELSE IF second is null OR num > second THEN',
  '      third ← second; second ← num',
  '    ELSE IF third is null OR num > third THEN',
  '      third ← num',
  '  IF third is null THEN RETURN first',
  '  RETURN third',
]

export const python = `def third_max(nums):
    first = second = third = None
    for num in nums:
        if num in (first, second, third):
            continue
        if first is None or num > first:
            third, second, first = second, first, num
        elif second is None or num > second:
            third, second = second, num
        elif third is None or num > third:
            third = num
    return first if third is None else third`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 12 }
