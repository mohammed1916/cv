// Contains Duplicate with a hash set: scan left to right, stop at the first repeat.
// Visual limit (not an algorithm limit): at most 12 numbers keep the trace readable.
export const VISUAL_LIMIT = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty set of values already seen.' },
  { id: 'scan', label: 'Next number', description: 'Take the next number from left to right.' },
  { id: 'check', label: 'Check set', description: 'Ask whether this number is already in the set.' },
  { id: 'found', label: 'Repeat found', description: 'The number is already in the set, so a duplicate exists.' },
  { id: 'add', label: 'Add to set', description: 'The number is new, so record it and continue.' },
  { id: 'done', label: 'Answer', description: 'Return the answer for the whole array.' },
]

// Official constraints: 1 <= nums.length <= 10^5 and -10^9 <= nums[i] <= 10^9.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of integers, such as [1, 2, 1].')
  }
  if (!Array.isArray(nums)) throw new Error('Enter a JSON array of integers.')
  if (nums.length < 1 || nums.length > 100000) throw new Error('The array must have between 1 and 10^5 numbers.')
  if (!nums.every(value => Number.isInteger(value) && value >= -1000000000 && value <= 1000000000)) {
    throw new Error('Each number must be an integer from -10^9 to 10^9.')
  }
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: at most ${VISUAL_LIMIT} numbers for a readable trace. The algorithm itself has no such limit.`)
  }
  return nums
}

export function buildTrace(nums) {
  const seen = new Set()
  const frames = []
  const emit = fields => frames.push({ nums, seen: [...seen], i: -1, value: null, found: false, ...fields })

  emit({ phase: 'init', activeLine: 2, message: 'Start with an empty set.' })
  for (let i = 0; i < nums.length; i++) {
    const value = nums[i]
    emit({ phase: 'scan', activeLine: 3, i, value, message: `Take nums[${i}] = ${value}.` })
    if (seen.has(value)) {
      emit({ phase: 'found', activeLine: 4, i, value, found: true, message: `${value} is already in the set: duplicate found.` })
      emit({ phase: 'done', activeLine: 4, i, value, found: true, result: true, message: 'Return true.' })
      return { input: nums, result: true, frames }
    }
    emit({ phase: 'check', activeLine: 4, i, value, message: `${value} is not in the set yet.` })
    seen.add(value)
    emit({ phase: 'add', activeLine: 5, i, value, message: `Add ${value} to the set.` })
  }
  emit({ phase: 'done', activeLine: 6, i: nums.length - 1, value: null, result: false, message: 'No value repeated: return false.' })
  return { input: nums, result: false, frames }
}

export const code = [
  'FUNCTION containsDuplicate(nums)',
  '  seen ← empty set',
  '  FOR EACH x IN nums',
  '    IF x IS IN seen THEN RETURN true',
  '    ADD x TO seen',
  '  RETURN false',
]

export const python = `def contains_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7 }
