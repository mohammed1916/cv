// Sign marking: a value v points at slot |v| - 1. Negate that slot on first visit; a second visit
// finds it already negative, which means v is a duplicate. Uses O(1) extra space besides the output.
// Official constraints (verified against the recovered statement): 1 <= n <= 10^5, 1 <= nums[i] <= n,
// each value appears once or twice. The visual is capped at VISUAL_LIMIT elements (a labelled visual limit);
// buildTrace itself has no size limit.
export const VISUAL_LIMIT = 64

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty result list. The array itself is the marking space.' },
  { id: 'read', label: 'Read value', description: 'Take nums[i] and find its target slot, |nums[i]| - 1.' },
  { id: 'check', label: 'Check slot', description: 'If the target slot is already negative, this value was seen before.' },
  { id: 'found', label: 'Duplicate', description: 'The value appears a second time, so record it once.' },
  { id: 'mark', label: 'Mark seen', description: 'First visit: negate the target slot to mark the value as seen.' },
  { id: 'done', label: 'Complete', description: 'Return every value that appeared twice.' },
]

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the array as JSON, for example [4,3,2,7,8,2,3,1].')
  }
  if (!Array.isArray(nums) || !nums.every(Number.isInteger)) throw new Error('nums must be an array of integers.')
  const n = nums.length
  if (n < 1) throw new Error('nums needs at least one element.')
  if (n > VISUAL_LIMIT) throw new Error(`The visual handles at most ${VISUAL_LIMIT} elements.`)
  if (!nums.every(v => v >= 1 && v <= n)) throw new Error('Each value must be between 1 and n (the array length).')
  const counts = new Map()
  for (const v of nums) counts.set(v, (counts.get(v) ?? 0) + 1)
  if ([...counts.values()].some(c => c > 2)) throw new Error('Each value may appear at most twice.')
  return nums
}

export function buildTrace(input) {
  const nums = [...input]
  const frames = []
  const result = []
  const push = (fields) => frames.push({
    ...fields,
    values: [...nums],
    duplicates: [...result],
  })

  push({ phase: 'init', i: -1, index: null, activeLine: 2, message: `Start with ${nums.length} values and no duplicates.` })
  for (let i = 0; i < nums.length; i++) {
    const value = Math.abs(nums[i])
    const index = value - 1
    push({ phase: 'read', i, index, activeLine: 4, message: `nums[${i}] = ${value}, so its slot is ${index}.` })
    if (nums[index] < 0) {
      result.push(value)
      push({ phase: 'found', i, index, activeLine: 6, message: `Slot ${index} is already negative: ${value} is a duplicate.` })
    } else {
      push({ phase: 'check', i, index, activeLine: 5, message: `Slot ${index} is positive: ${value} is new.` })
      nums[index] = -nums[index]
      push({ phase: 'mark', i, index, activeLine: 7, message: `Negate slot ${index} to mark ${value} as seen.` })
    }
  }
  push({ phase: 'done', i: nums.length, index: null, activeLine: 8, message: `Done: duplicates ${result.length ? result.join(', ') : 'none'}.` })
  return { input, result, frames }
}

export const code = [
  'FUNCTION findDuplicates(nums)',
  '  result ← empty list',
  '  FOR i FROM 0 TO length(nums) − 1',
  '    index ← |nums[i]| − 1',
  '    IF nums[index] < 0 THEN',
  '      ADD |nums[i]| TO result',
  '    ELSE nums[index] ← −nums[index]',
  '  RETURN result',
]

export const python = `def find_duplicates(nums):
    result = []
    for i in range(len(nums)):
        index = abs(nums[i]) - 1
        if nums[index] < 0:
            result.append(abs(nums[i]))
        else:
            nums[index] = -nums[index]
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 8, 8: 9 }
