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
  // Two-value comparison each condition checks, read from the same values the code compares.
  const compareFor = (activeLine, nums, i, j) => {
    if (activeLine === 3) return { left: { label: `nums[${i}]`, value: nums[i] }, right: { label: `nums[${i + 1}]`, value: nums[i + 1] }, op: '>=', verdict: 'Not smaller, so move i left.' }
    if (activeLine === 4) return { left: { label: `nums[${i}]`, value: nums[i] }, right: { label: `nums[${i + 1}]`, value: nums[i + 1] }, op: '<', verdict: 'Smaller, so this i is the pivot.' }
    if (activeLine === 6) {
      const larger = nums[j] > nums[i]
      return { left: { label: `nums[${j}]`, value: nums[j] }, right: { label: 'Pivot', value: nums[i] }, op: larger ? '>' : '<=', verdict: larger ? 'Larger than the pivot, so this is the successor.' : 'Not larger, so move j left.' }
    }
    return null
  }
  const snap = (phase, activeLine, extra, message) => {
    const merged = { i: -1, j: -1, swapJ: -1, reverseStart: -1, ...extra }
    frames.push({
      phase, activeLine, message, nums: [...nums], pythonLine: pythonLineMap[activeLine],
      ...merged, compare: compareFor(activeLine, nums, merged.i, merged.j),
    })
  }

  let i = n - 2
  snap('find-pivot', 2, { i, why: `Start at index ${i}, the second-to-last, because the pivot needs a value to its right.` }, `Start with i = ${i}. Look for the rightmost index where nums[i] < nums[i+1].`)
  while (i >= 0 && nums[i] >= nums[i + 1]) {
    snap('find-pivot', 3, { i, why: `nums[${i}] = ${nums[i]} is not below nums[${i + 1}] = ${nums[i + 1]}, so this position cannot be the pivot; move left.` }, `nums[${i}] = ${nums[i]} is not smaller than nums[${i + 1}] = ${nums[i + 1]}, so move i left.`)
    i--
  }
  if (i < 0) {
    nums.reverse()
    snap('reverse', 8, { i: -1, reverseStart: 0, why: `No rising pair exists, so the whole array is reversed to reach the smallest arrangement.` }, 'No pivot: the array is fully non-increasing, so the next permutation wraps. Reverse all of it.')
    snap('done', 9, { why: `The array [${nums.join(', ')}] is the smallest arrangement, so it is returned.` }, `Return [${nums.join(', ')}], the smallest arrangement.`)
    return { input, result: nums, frames }
  }
  snap('found-pivot', 4, { i, why: `nums[${i}] = ${nums[i]} is below nums[${i + 1}] = ${nums[i + 1]}, so index ${i} is the pivot.` }, `Pivot at i = ${i}: nums[${i}] = ${nums[i]} < nums[${i + 1}] = ${nums[i + 1]}.`)

  let j = n - 1
  snap('found-swap', 5, { i, j, why: `The successor search starts from the far end, index ${j}.` }, `Start j at the end, index ${j}.`)
  while (nums[j] <= nums[i]) {
    snap('found-swap', 6, { i, j, why: `${nums[j]} is not above the pivot ${nums[i]}, so the successor must lie further left.` }, `nums[${j}] = ${nums[j]} is not larger than the pivot ${nums[i]}; move j left.`)
    j--
  }
  snap('found-swap', 6, { i, j, why: `${nums[j]} is the first value above the pivot ${nums[i]} found from the right, so it is the smallest larger value.` }, `nums[${j}] = ${nums[j]} is the smallest value larger than the pivot ${nums[i]}.`)

  ;[nums[i], nums[j]] = [nums[j], nums[i]]
  snap('swapped', 7, { i, j, swapJ: j, why: `Index ${i} now holds ${nums[i]} and index ${j} holds the old pivot, the smallest step up.` }, `Swap nums[${i}] and nums[${j}] → [${nums.join(', ')}].`)

  let lo = i + 1, hi = n - 1
  snap('reverse', 8, { i, reverseStart: lo, why: `The suffix from index ${lo} is non-increasing, so reversing it gives its smallest order.` }, `Reverse the suffix after index ${i}; it was non-increasing, so it becomes the smallest arrangement.`)
  while (lo < hi) {
    ;[nums[lo], nums[hi]] = [nums[hi], nums[lo]]
    lo++; hi--
    if (lo < hi) snap('reverse', 8, { i, reverseStart: i + 1, why: `Swap the suffix ends at ${lo - 1} and ${hi + 1}, moving toward the middle.` }, `Swap the ends of the suffix. The unfinished middle is indices ${lo}..${hi}.`)
  }
  snap('done', 9, { why: `The reversed suffix completes the next permutation [${nums.join(', ')}].` }, `Return [${nums.join(', ')}].`)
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
