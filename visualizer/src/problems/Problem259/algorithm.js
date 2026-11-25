// 3Sum smaller: sort, fix the first index, then walk two pointers inward. When a triple sums below the
// target, every index between left and right also works with that left, so the whole block is counted at once.
// Official numeric bounds are NOT verified against a local raw statement (see the report).

// Visual limit only: each frame copies the sorted array, so the workspace caps the length. The solver has no cap.
export const MAX_VISUAL_VALUES = 60

export const phases = [
  { id: 'init', label: 'Sort', description: 'Sort the values ascending. Sorting keeps the sum monotone as the pointers move.' },
  { id: 'fix', label: 'Fix first', description: 'Fix the first index and place left just after it and right at the end.' },
  { id: 'test', label: 'Test triple', description: 'Add the values at first, left and right, and compare the sum with the target.' },
  { id: 'count', label: 'Count block', description: 'The sum is below the target, so every index from left + 1 to right forms a valid triple.' },
  { id: 'move', label: 'Move right', description: 'The sum is not below the target, so the right value is too large; move right inward.' },
  { id: 'done', label: 'Complete', description: 'Return the number of triples found.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter [nums, target], for example [[-2,0,1,3],2].')
  }
  if (!Array.isArray(parsed) || parsed.length !== 2) throw new Error('Input must be [nums, target].')
  const [nums, target] = parsed
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  nums.forEach((value, index) => {
    if (!Number.isInteger(value)) throw new Error(`nums[${index}] must be an integer.`)
  })
  if (!Number.isInteger(target)) throw new Error('target must be an integer.')
  if (nums.length > MAX_VISUAL_VALUES) throw new Error(`Visual limit: at most ${MAX_VISUAL_VALUES} values so frames stay small. The solver itself has no cap.`)
  return { nums: [...nums], target }
}

export function buildTrace({ nums: original, target }) {
  const nums = [...original].sort((a, b) => a - b)
  const frames = []
  let count = 0
  const snap = fields => frames.push({ first: null, left: null, right: null, sum: null, count, nums: [...nums], target, ...fields })

  snap({ phase: 'init', activeLine: 2, message: `Sort ascending: [${nums.join(', ')}]. Count starts at 0.` })

  for (let first = 0; first < nums.length - 2; first += 1) {
    let left = first + 1
    let right = nums.length - 1
    snap({ phase: 'fix', activeLine: 4, first, left, right,
      message: `Fix first at index ${first} (value ${nums[first]}). Left starts at ${left}, right at ${right}.` })
    while (left < right) {
      const sum = nums[first] + nums[left] + nums[right]
      snap({ phase: 'test', activeLine: 6, first, left, right, sum,
        message: `${nums[first]} + ${nums[left]} + ${nums[right]} = ${sum}, compared with target ${target}.` })
      if (sum < target) {
        count += right - left
        snap({ phase: 'count', activeLine: 7, first, left, right, sum,
          message: `${sum} < ${target}: every index from ${left + 1} to ${right} works, adding ${right - left} triple(s).` })
        left += 1
      } else {
        snap({ phase: 'move', activeLine: 8, first, left, right, sum,
          message: `${sum} is not below ${target}: move right down.` })
        right -= 1
      }
    }
  }

  snap({ phase: 'done', activeLine: 9, message: `Done. ${count} triple(s) have a sum below ${target}.` })
  return { input: { nums: [...original], target }, result: count, frames }
}

export const code = [
  'FUNCTION threeSumSmaller(nums, target)',
  '  sort nums ascending; count ← 0',
  '  FOR first FROM 0 TO length(nums) − 3',
  '    left ← first + 1; right ← length(nums) − 1',
  '    WHILE left < right',
  '      IF nums[first] + nums[left] + nums[right] < target THEN',
  '        count ← count + (right − left); left ← left + 1',
  '      ELSE right ← right − 1',
  '  RETURN count',
]

export const python = `def three_sum_smaller(nums, target):
    nums = sorted(nums)
    count = 0
    for first in range(len(nums) - 2):
        left, right = first + 1, len(nums) - 1
        while left < right:
            if nums[first] + nums[left] + nums[right] < target:
                count += right - left
                left += 1
            else:
                right -= 1
    return count`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 11, 9: 12 }
