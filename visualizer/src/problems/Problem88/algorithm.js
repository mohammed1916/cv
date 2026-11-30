// Merge from the back: the largest unread value goes to the largest free slot of nums1, so no
// unread value of nums1 is overwritten before it is read.
export const phases = [
  { id: 'init', label: 'Start', description: 'Point i at the last real value of nums1, j at the last value of nums2, and k at the last slot.' },
  { id: 'compare', label: 'Compare', description: 'Compare the two largest unread values.' },
  { id: 'place_nums1', label: 'Place from nums1', description: 'The nums1 value is at least the nums2 value, so it fills slot k.' },
  { id: 'place_nums2', label: 'Place from nums2', description: 'The nums2 value is larger, so it fills slot k.' },
  { id: 'drain', label: 'Copy leftovers', description: 'nums1 is used up. Copy the remaining nums2 values; leftover nums1 values are already in place.' },
  { id: 'done', label: 'Complete', description: 'nums1 now holds the merged, sorted values.' },
]

// Official constraints: both prefixes are sorted non-decreasing, nums1.length = m + n,
// nums2.length = n, 0 <= m, n <= 200, 1 <= m + n <= 200, and values are within ±10^9.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON, for example {"nums1":[1,2,3,0,0,0],"m":3,"nums2":[2,5,6],"n":3}.')
  }
  const { nums1, m, nums2, n } = data ?? {}
  if (!Array.isArray(nums1) || !Array.isArray(nums2)) throw new Error('nums1 and nums2 must be arrays.')
  if (!Number.isInteger(m) || !Number.isInteger(n) || m < 0 || n < 0 || m > 200 || n > 200) throw new Error('m and n must be integers from 0 to 200.')
  if (m + n < 1 || m + n > 200) throw new Error('m + n must be between 1 and 200.')
  if (nums1.length !== m + n) throw new Error('nums1 must have m + n slots.')
  if (nums2.length !== n) throw new Error('nums2 must have n values.')
  const allValues = [...nums1, ...nums2]
  if (allValues.some(value => !Number.isInteger(value) || Math.abs(value) > 1e9)) throw new Error('Values must be integers from -10^9 to 10^9.')
  const sorted = list => list.every((value, index) => index === 0 || list[index - 1] <= value)
  if (!sorted(nums1.slice(0, m))) throw new Error('The first m values of nums1 must be sorted in non-decreasing order.')
  if (!sorted(nums2)) throw new Error('nums2 must be sorted in non-decreasing order.')
  return { nums1: [...nums1], m, nums2: [...nums2], n }
}

export function buildTrace({ nums1, m, nums2, n }) {
  const a = [...nums1]
  const frames = []
  let i = m - 1
  let j = n - 1
  let k = m + n - 1

  const push = (phase, activeLine, message, written = null, extra = {}) => frames.push({
    phase, activeLine, message, written, i, j, k, m, n,
    a: [...a],
    b: [...nums2],
    why: '', compare: null, ...extra,
  })

  push('init', 2, `Start with i=${i}, j=${j} and k=${k}: fill from the back of nums1.`, null, { why: `Slot ${k} is the last free slot, and every unread value sits at or before index ${i} of nums1 or ${j} of nums2, so writing from the back cannot overwrite one.` })

  while (i >= 0 && j >= 0) {
    const cmp = { left: { label: `nums1[${i}]`, value: a[i] }, right: { label: `nums2[${j}]`, value: nums2[j] }, op: '>=' }
    push('compare', 4, `Compare nums1[${i}]=${a[i]} with nums2[${j}]=${nums2[j]}.`, null, { why: `Slot ${k} is the largest free slot, so the larger of nums1[${i}]=${a[i]} and nums2[${j}]=${nums2[j]} must go there.`, compare: { ...cmp, verdict: 'The result decides which list gives the next value.' } })
    if (a[i] >= nums2[j]) {
      a[k] = a[i]
      push('place_nums1', 5, `${a[k]} from nums1 goes to slot ${k}; then i moves left.`, k, { why: `nums1[${i}]=${a[k]} is at least nums2[${j}]=${nums2[j]}, so it is the larger unread value and moves to slot ${k}.`, compare: { ...cmp, verdict: 'Not smaller, so the nums1 value goes first.' } })
      i--
    } else {
      a[k] = nums2[j]
      push('place_nums2', 7, `${a[k]} from nums2 goes to slot ${k}; then j moves left.`, k, { why: `nums2[${j}]=${nums2[j]} is larger than nums1[${i}]=${a[i]}, so it moves to slot ${k}.`, compare: { ...cmp, op: '<', verdict: 'Smaller, so the nums2 value goes first.' } })
      j--
    }
    k--
  }

  while (j >= 0) {
    a[k] = nums2[j]
    push('drain', 10, `nums1 is used up: copy nums2[${j}]=${a[k]} to slot ${k}.`, k, { why: `nums1 has no unread values left, so the remaining nums2[${j}]=${a[k]} must fill slot ${k}.` })
    j--
    k--
  }

  push('done', 11, `Done. nums1 = [${a.join(', ')}].`, null, { why: `All ${m + n} slots are written and each one took the largest unread value, so nums1 = [${a.join(', ')}] is sorted.` })
  return { input: { nums1: [...nums1], m, nums2: [...nums2], n }, result: a, frames }
}

export const code = [
  'FUNCTION merge(nums1, m, nums2, n)',
  '  i ← m − 1; j ← n − 1; k ← m + n − 1',
  '  WHILE i ≥ 0 AND j ≥ 0',
  '    IF nums1[i] ≥ nums2[j] THEN',
  '      nums1[k] ← nums1[i]; i ← i − 1',
  '    ELSE',
  '      nums1[k] ← nums2[j]; j ← j − 1',
  '    k ← k − 1',
  '  WHILE j ≥ 0',
  '    nums1[k] ← nums2[j]; j ← j − 1; k ← k − 1',
  '  RETURN nums1',
]

export const python = `def merge(nums1, m, nums2, n):
    i, j, k = m - 1, n - 1, m + n - 1
    while i >= 0 and j >= 0:
        if nums1[i] >= nums2[j]:
            nums1[k] = nums1[i]
            i -= 1
        else:
            nums1[k] = nums2[j]
            j -= 1
        k -= 1
    while j >= 0:
        nums1[k] = nums2[j]
        j -= 1
        k -= 1
    return nums1`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 10, 9: 11, 10: 12, 11: 15 }
