// Remove Duplicates from Sorted Array: keep the first of each run of equal values, in place.
// k is the next write slot; nums[0 .. k-1] holds the unique values once the scan ends.

export const phases = [
  { id: 'init', label: 'Start', description: 'The first value is always kept, so the next write slot k starts at 1.' },
  { id: 'loop', label: 'Next index', description: 'Scan i from 1 to the last index.' },
  { id: 'compare', label: 'Compare', description: 'Compare nums[i] with the last kept value, nums[k - 1]. The array is sorted, so equal values are adjacent.' },
  { id: 'write', label: 'Write new value', description: 'nums[i] is a new value, so copy it into the write slot nums[k].' },
  { id: 'increment', label: 'Advance k', description: 'The write slot now holds a kept value, so move k forward.' },
  { id: 'skip', label: 'Skip duplicate', description: 'nums[i] equals the last kept value, so leave k unchanged.' },
  { id: 'done', label: 'Return', description: 'Return k. The first k entries are the unique values in order.' },
]

// Official constraints: 1 <= length <= 3 * 10^4, -100 <= nums[i] <= 100, sorted non-decreasing.
// An empty array is accepted as an extra boundary case that returns 0.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim() || '[]')
  } catch {
    throw new Error('Enter the array as JSON integers, for example [0,0,1,1,2].')
  }
  if (!Array.isArray(nums) || !nums.every(value => Number.isInteger(value))) throw new Error('The input must be a JSON array of integers.')
  if (nums.length > 30000) throw new Error('The official constraints allow at most 30000 values.')
  if (nums.some(value => value < -100 || value > 100)) throw new Error('Values must be between -100 and 100.')
  if (nums.some((value, index) => index > 0 && value < nums[index - 1])) throw new Error('The array must be sorted in non-decreasing order.')
  return nums
}

export function buildTrace(numsIn) {
  const arr = [...numsIn]
  const frames = []
  const snap = fields => frames.push({ i: null, k: 0, compare: null, ...fields, arr: [...arr] })

  if (arr.length === 0) {
    snap({ why: 'An empty array has no values to keep, so the count is zero.', phase: 'done', activeLine: 2, k: 0, message: 'Empty array: return 0.' })
    return { input: numsIn, result: [], frames }
  }

  let k = 1
  snap({ why: `nums[0] = ${arr[0]} has nothing before it to repeat, so it is kept and k starts at 1.`, phase: 'init', activeLine: 3, k, message: 'k = 1: nums[0] is always kept.' })
  for (let i = 1; i < arr.length; i++) {
    snap({ why: `Index i = ${i} is the next value to check; every index from 1 to ${arr.length - 1} is visited once, left to right.`, phase: 'loop', activeLine: 4, i, k, message: `i = ${i}.` })
    snap({ why: `Sorted input puts equal values next to each other, so nums[${i}] = ${arr[i]} only needs comparing with the last kept value nums[${k - 1}] = ${arr[k - 1]}.`, compare: { left: { label: `nums[${i}]`, value: arr[i] }, right: { label: `nums[${k - 1}]`, value: arr[k - 1] }, op: arr[i] !== arr[k - 1] ? '≠' : '=', verdict: arr[i] !== arr[k - 1] ? 'Different, so it is a new value.' : 'Equal, so it is a duplicate.' }, phase: 'compare', activeLine: 5, i, k,
      message: `nums[${i}] = ${arr[i]} compared with last kept nums[${k - 1}] = ${arr[k - 1]}.` })
    if (arr[i] !== arr[k - 1]) {
      arr[k] = arr[i]
      snap({ why: `${arr[i]} differs from the last kept ${arr[k - 1]}, so it is new and must be copied into slot ${k}.`, phase: 'write', activeLine: 6, i, k, message: `New value ${arr[i]}: write it to nums[${k}].` })
      k += 1
      snap({ why: `Slot ${k - 1} now holds ${arr[k - 1]}, so the count of kept values grows from ${k - 1} to ${k}.`, phase: 'increment', activeLine: 7, i, k, message: `k = ${k}.` })
    } else {
      snap({ why: `${arr[i]} equals the last kept ${arr[k - 1]}, so it is not copied and k stays at ${k}.`, phase: 'skip', activeLine: 5, i, k, message: `${arr[i]} repeats the last kept value, so skip it.` })
    }
  }
  snap({ why: `Every index has been scanned; the first ${k} entries, [${arr.slice(0, k).join(', ')}], are the unique values.`, phase: 'done', activeLine: 8, i: null, k, message: `Return k = ${k}. The first ${k} values are unique.` })
  return { input: numsIn, result: arr.slice(0, k), frames }
}

export const code = [
  'FUNCTION removeDuplicates(nums)',
  '  IF nums is empty THEN RETURN 0',
  '  k ← 1',
  '  FOR i FROM 1 TO length(nums) − 1',
  '    IF nums[i] ≠ nums[k − 1] THEN',
  '      nums[k] ← nums[i]',
  '      k ← k + 1',
  '  RETURN k',
]

export const python = `def remove_duplicates(nums):
    if not nums:
        return 0
    k = 1
    for i in range(1, len(nums)):
        if nums[i] != nums[k - 1]:
            nums[k] = nums[i]
            k += 1
    return k`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9 }
