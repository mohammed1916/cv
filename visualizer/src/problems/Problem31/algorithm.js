// Next permutation: rearrange nums in place into the next arrangement in dictionary order.

export const phases = [
  { id: 'find-pivot', label: 'Find pivot', description: 'Scan from the right for the rightmost index i with nums[i] < nums[i+1].' },
  { id: 'found-pivot', label: 'Pivot found', description: 'The suffix after i is non-increasing; nums[i] is the pivot to change.' },
  { id: 'found-swap', label: 'Find successor', description: 'Scan from the right for the smallest value larger than the pivot.' },
  { id: 'swapped', label: 'Swap', description: 'Exchange the pivot with its successor so the prefix grows by the smallest step.' },
  { id: 'reverse', label: 'Reverse suffix', description: 'Reverse the suffix after the pivot to make it the smallest arrangement.' },
  { id: 'done', label: 'Complete', description: 'The array now holds the next permutation.' },
]

// Official constraints: 1 to 100 integers, each from 0 to 100.
export function parseInput(text) {
  const nums = typeof text === 'string' ? JSON.parse(text) : text
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 100) throw new Error('Enter a JSON array of 1 to 100 integers.')
  if (!nums.every(value => Number.isInteger(value) && value >= 0 && value <= 100)) throw new Error('Each value must be an integer from 0 to 100.')
  return nums
}

export function buildTrace(input) {
  const nums = [...input]
  const n = nums.length
  const frames = []
  const snap = (phase, activeLine, extra, message) => frames.push({
    phase, activeLine, message, nums: [...nums], pythonLine: pythonLineMap[activeLine],
    i: -1, j: -1, swapJ: -1, reverseStart: -1, ...extra,
  })

  let i = n - 2
  snap('find-pivot', 2, { i }, `Start with i = ${i}. Look for the rightmost index where nums[i] < nums[i+1].`)
  while (i >= 0 && nums[i] >= nums[i + 1]) {
    snap('find-pivot', 3, { i }, `nums[${i}] = ${nums[i]} is not smaller than nums[${i + 1}] = ${nums[i + 1]}, so move i left.`)
    i--
  }
  if (i < 0) {
    nums.reverse()
    snap('reverse', 8, { i: -1, reverseStart: 0 }, 'No pivot: the array is fully non-increasing, so the next permutation wraps. Reverse all of it.')
    snap('done', 9, {}, `Return [${nums.join(', ')}], the smallest arrangement.`)
    return { input, result: nums, frames }
  }
  snap('found-pivot', 4, { i }, `Pivot at i = ${i}: nums[${i}] = ${nums[i]} < nums[${i + 1}] = ${nums[i + 1]}.`)

  let j = n - 1
  snap('found-swap', 5, { i, j }, `Start j at the end, index ${j}.`)
  while (nums[j] <= nums[i]) {
    snap('found-swap', 6, { i, j }, `nums[${j}] = ${nums[j]} is not larger than the pivot ${nums[i]}; move j left.`)
    j--
  }
  snap('found-swap', 6, { i, j }, `nums[${j}] = ${nums[j]} is the smallest value larger than the pivot ${nums[i]}.`)

  ;[nums[i], nums[j]] = [nums[j], nums[i]]
  snap('swapped', 7, { i, j, swapJ: j }, `Swap nums[${i}] and nums[${j}] → [${nums.join(', ')}].`)

  let lo = i + 1, hi = n - 1
  snap('reverse', 8, { i, reverseStart: lo }, `Reverse the suffix after index ${i}; it was non-increasing, so it becomes the smallest arrangement.`)
  while (lo < hi) {
    ;[nums[lo], nums[hi]] = [nums[hi], nums[lo]]
    lo++; hi--
    if (lo < hi) snap('reverse', 8, { i, reverseStart: i + 1 }, `Swap the ends of the suffix. The unfinished middle is indices ${lo}..${hi}.`)
  }
  snap('done', 9, {}, `Return [${nums.join(', ')}].`)
  return { input, result: nums, frames }
}

export const code = [
  'nextPermutation(nums):',
  '  i ← length(nums) − 2',
  '  while i ≥ 0 and nums[i] ≥ nums[i+1]: i ← i − 1',
  '  if i ≥ 0:',
  '    j ← length(nums) − 1',
  '    while nums[j] ≤ nums[i]: j ← j − 1',
  '    swap nums[i] and nums[j]',
  '  reverse nums from index i+1 to the end',
  '  return nums',
]

export const python = `def nextPermutation(nums):
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    lo, hi = i + 1, len(nums) - 1
    while lo < hi:
        nums[lo], nums[hi] = nums[hi], nums[lo]
        lo += 1
        hi -= 1
    return nums`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 9, 8: 10, 9: 15 }
