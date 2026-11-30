// Binary search for the rotation point. Comparing the middle value with the right end
// tells which half holds the smallest value.
export const phases = [
  { id: 'init', label: 'Search window', description: 'The window covers the whole array. The minimum lies somewhere inside it.' },
  { id: 'loop', label: 'Check window', description: 'While the window has more than one value, keep narrowing it.' },
  { id: 'calc_mid', label: 'Probe middle', description: 'Take the middle index. Its value is compared with the rightmost value of the window.' },
  { id: 'go_right', label: 'Go right', description: 'The middle is larger than the right end, so the drop, and the minimum, lie strictly to its right.' },
  { id: 'go_left', label: 'Keep left', description: 'The middle is smaller than the right end, so the middle may itself be the minimum and stays in the window.' },
  { id: 'done', label: 'Complete', description: 'The window has one value left, and it is the minimum.' },
]

// Official constraints: 1 <= n <= 5000, -5000 <= value <= 5000, values are unique, and the
// array is sorted then rotated 1 to n times. Visual limit: the scene draws at most 40 values.
const VISUAL_LIMIT = 40

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of integers, for example [3,4,5,1,2].')
  }
  if (!Array.isArray(nums) || nums.length < 1) throw new Error('Enter a non-empty JSON array of integers.')
  if (nums.length > 5000) throw new Error('The array may have at most 5000 values.')
  if (!nums.every(v => Number.isInteger(v) && v >= -5000 && v <= 5000)) throw new Error('Every value must be an integer from -5000 to 5000.')
  if (new Set(nums).size !== nums.length) throw new Error('Values must be unique.')
  if (nums.length >= 2) {
    const drops = nums.filter((v, i) => v > nums[(i + 1) % nums.length]).length
    if (drops !== 1) throw new Error('The array must be sorted in increasing order and then rotated.')
  }
  if (nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: the scene draws at most ${VISUAL_LIMIT} values.`)
  return nums
}

export const code = [
  'FUNCTION findMin(nums)',
  '  lo ← 0, hi ← length(nums) − 1',
  '  WHILE lo < hi',
  '    mid ← (lo + hi) // 2',
  '    IF nums[mid] > nums[hi] THEN',
  '      lo ← mid + 1',
  '    ELSE',
  '      hi ← mid',
  '  RETURN nums[lo]',
]

export const python = `def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`

// Same shape in pseudocode and Python, so each line maps to itself.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }

export function buildTrace(nums) {
  const frames = []
  let lo = 0
  let hi = nums.length - 1
  const push = fields => frames.push({ lo, hi, mid: null, compare: null, result: null, why: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: `The minimum can be anywhere in the array, so the window starts as all ${nums.length} values, from index 0 to index ${hi}.`, message: `Start with lo=0 and hi=${hi}. The array may be rotated.` })
  while (lo < hi) {
    push({ phase: 'loop', activeLine: 3, why: `${hi - lo + 1} values remain in the window (indices ${lo} to ${hi}). Two or more are needed to compare, so the loop continues.`, message: `lo=${lo} < hi=${hi}, so the window still has more than one value.` })
    const mid = Math.floor((lo + hi) / 2)
    const midValue = nums[mid]
    const endValue = nums[hi]
    const compareFor = verdict => ({
      left: { label: `nums[${mid}]`, value: midValue },
      right: { label: `nums[${hi}]`, value: endValue },
      op: midValue > endValue ? '>' : '<=',
      verdict,
    })
    push({ phase: 'calc_mid', activeLine: 4, mid, compare: compareFor('Next, decide which side keeps the drop.'), why: `The middle is index ${mid}. Comparing it with the right end, index ${hi}, shows which side of mid holds the rotation drop.`, message: `mid = (${lo} + ${hi}) // 2 = ${mid}. nums[mid] = ${midValue}, nums[hi] = ${endValue}.` })
    if (midValue > endValue) {
      lo = mid + 1
      push({ phase: 'go_right', activeLine: 6, mid, compare: compareFor('The minimum lies to the right of mid.'), why: `${midValue} is larger than ${endValue}, so the array drops somewhere after index ${mid}. The minimum must be to its right, so lo moves to ${lo}.`, message: `${midValue} > ${endValue}: the minimum is to the right of mid. lo = ${lo}.` })
    } else {
      hi = mid
      push({ phase: 'go_left', activeLine: 8, mid, compare: compareFor('The minimum is at mid or to its left.'), why: `${midValue} is not larger than ${endValue}, so indices ${mid} to the old end are sorted. The minimum is at index ${mid} or left of it, so hi moves to ${hi}.`, message: `${midValue} is not greater than ${endValue}: the minimum is mid or to its left. hi = ${hi}.` })
    }
  }
  push({ phase: 'done', activeLine: 9, result: nums[lo], why: `The loop stops here because lo equals hi (both ${lo}), so the window holds one index. Its value ${nums[lo]} is the minimum.`, message: `lo == hi == ${lo}. The minimum is ${nums[lo]}.` })
  return { input: nums, result: nums[lo], frames }
}
