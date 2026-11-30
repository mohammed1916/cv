// Binary search for the rotation point when values may repeat. Equal end values hide the
// break, so the right end shrinks by one for that step.
export const phases = [
  { id: 'init', label: 'Search window', description: 'The window covers the whole array. The minimum lies somewhere inside it.' },
  { id: 'loop', label: 'Check window', description: 'While the window has more than one value, keep narrowing it.' },
  { id: 'calc_mid', label: 'Probe middle', description: 'Take the middle index and compare its value with the rightmost value of the window.' },
  { id: 'go_right', label: 'Go right', description: 'The middle is larger than the right end, so the drop, and the minimum, lie strictly to its right.' },
  { id: 'go_left', label: 'Keep left', description: 'The middle is smaller than the right end, so the middle may be the minimum and stays in the window.' },
  { id: 'shrink', label: 'Drop equal end', description: 'The middle equals the right end, so the right end is removed one step at a time because the break may be hidden.' },
  { id: 'done', label: 'Complete', description: 'The window has one value left, and it is the minimum.' },
]

// Official constraints: 1 <= n <= 5000, -5000 <= value <= 5000, duplicates allowed, and the
// array is sorted then rotated 1 to n times. Visual limit: the scene draws at most 40 values.
const VISUAL_LIMIT = 40

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of integers, for example [2,2,2,0,2].')
  }
  if (!Array.isArray(nums) || nums.length < 1) throw new Error('Enter a non-empty JSON array of integers.')
  if (nums.length > 5000) throw new Error('The array may have at most 5000 values.')
  if (!nums.every(v => Number.isInteger(v) && v >= -5000 && v <= 5000)) throw new Error('Every value must be an integer from -5000 to 5000.')
  if (nums.length >= 2) {
    const drops = nums.filter((v, i) => v > nums[(i + 1) % nums.length]).length
    if (drops > 1) throw new Error('The array must be sorted in non-decreasing order and then rotated.')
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
  '    ELSE IF nums[mid] < nums[hi] THEN',
  '      hi ← mid',
  '    ELSE',
  '      hi ← hi − 1',
  '  RETURN nums[lo]',
]

export const python = `def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        elif nums[mid] < nums[hi]:
            hi = mid
        else:
            hi -= 1
    return nums[lo]`

// Same shape in pseudocode and Python, so each line maps to itself.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11 }

export function buildTrace(nums) {
  const frames = []
  let lo = 0
  let hi = nums.length - 1
  const push = fields => frames.push({ lo, hi, mid: null, compare: null, result: null, why: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: `We do this step and repeat it until the window holds one value, and that value is the minimum. The window starts as all ${hi + 1} values, because the break could be anywhere.`, message: `Start with lo=0 and hi=${hi}. Duplicates may hide the break.` })
  while (lo < hi) {
    push({ phase: 'loop', activeLine: 3, why: `The window still covers ${hi - lo + 1} values (indices ${lo} to ${hi}), so it can be narrowed again.`, message: `lo=${lo} < hi=${hi}, so the window still has more than one value.` })
    const mid = Math.floor((lo + hi) / 2)
    const compare = { left: { label: 'nums[mid]', value: nums[mid] }, right: { label: 'nums[hi]', value: nums[hi] }, op: nums[mid] > nums[hi] ? '>' : nums[mid] < nums[hi] ? '<' : '=', verdict: nums[mid] > nums[hi] ? 'Larger than the right end, so the drop is to the right.' : nums[mid] < nums[hi] ? 'Smaller than the right end, so keep mid in the window.' : 'Equal to the right end, so the break may be hidden.' }
    push({ phase: 'calc_mid', activeLine: 4, mid, compare, why: `Probe mid=${mid}: nums[mid]=${nums[mid]} is compared with nums[hi]=${nums[hi]} to tell which side holds the drop.`, message: `mid = (${lo} + ${hi}) // 2 = ${mid}. nums[mid] = ${nums[mid]}, nums[hi] = ${nums[hi]}.` })
    if (nums[mid] > nums[hi]) {
      lo = mid + 1
      push({ phase: 'go_right', activeLine: 6, mid, compare, why: `nums[mid]=${nums[mid]} is above nums[hi]=${nums[hi]}, so the drop lies strictly right of mid. Move lo to ${lo}, which discards indices up to ${mid}.`, message: `${nums[mid]} > ${nums[hi]}: the minimum is to the right of mid. lo = ${lo}.` })
    } else if (nums[mid] < nums[hi]) {
      hi = mid
      push({ phase: 'go_left', activeLine: 8, mid, compare, why: `nums[mid]=${nums[mid]} is below nums[hi]=${nums[hi]}, so mid is not past the drop and could be the minimum. Move hi to ${hi}, keeping mid.`, message: `${compare.left.value} < ${compare.right.value}: the minimum is mid or to its left. hi = ${hi}.` })
    } else {
      hi -= 1
      push({ phase: 'shrink', activeLine: 10, mid, compare, why: `nums[mid]=${nums[mid]} equals nums[hi]=${nums[hi]}, so the break could hide on either side. The same value still sits at mid, so dropping only the right end keeps the minimum. Move hi to ${hi}.`, message: `${nums[mid]} = ${compare.right.value}: the break may be hidden, so drop the right end. hi = ${hi}.` })
    }
  }
  push({ phase: 'done', activeLine: 11, result: nums[lo], why: `The loop stops here because lo=${lo} equals hi=${hi}, so the window holds one value, nums[${lo}]=${nums[lo]}, which is the minimum.`, message: `lo == hi == ${lo}. The minimum is ${nums[lo]}.` })
  return { input: nums, result: nums[lo], frames }
}
