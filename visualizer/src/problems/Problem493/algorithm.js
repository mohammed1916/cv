// Merge sort counts reverse pairs: while both halves are sorted, each left value
// can be compared with right values using one moving pointer.

// Visual limit (labelled): the trace shows every comparison, so it accepts at most 12 values.
// The official range allows up to 50,000 values; the visual does not claim to animate that size.
export const VISUAL_LIMIT = 12

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with the whole array and a pair count of zero.' },
  { id: 'split', label: 'Split', description: 'Divide the current range in half. A range of one value has no pairs.' },
  { id: 'count', label: 'Count crossings', description: 'Both halves are sorted. Move the right pointer while the left value is more than twice the right value.' },
  { id: 'merge', label: 'Merge', description: 'Merge the two sorted halves so the enclosing level can count its own crossings.' },
  { id: 'done', label: 'Complete', description: 'Return the number of reverse pairs.' },
]

// Official constraints: 1 <= nums.length <= 50,000 and each value fits in a 32-bit signed integer.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the array as JSON, for example [1,3,2].')
  }
  if (!Array.isArray(nums) || !nums.every(Number.isInteger)) throw new Error('nums must be an array of integers.')
  if (nums.length < 1 || nums.length > 50000) throw new Error('nums must have between 1 and 50,000 values.')
  if (!nums.every(value => value >= -(2 ** 31) && value <= 2 ** 31 - 1)) throw new Error('Each value must fit in a 32-bit signed integer.')
  return nums
}

export function buildTrace(nums) {
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual trace limit is ${VISUAL_LIMIT} values; the solver itself accepts up to 50,000.`)
  }
  const arr = [...nums]
  const frames = []
  let count = 0
  const push = fields => frames.push({
    lo: null, hi: null, mid: null, i: null, j: null, verdict: null, added: 0,
    ...fields, arr: [...arr], count,
  })

  push({ phase: 'start', activeLine: 2, lo: 0, hi: arr.length, message: `Start with ${arr.length} values and a pair count of 0.` })

  function sortAndCount(lo, hi) {
    if (hi - lo <= 1) {
      push({ phase: 'split', activeLine: 4, lo, hi, message: `Range [${lo}, ${hi}) has at most one value, so it has no pairs.` })
      return
    }
    const mid = Math.floor((lo + hi) / 2)
    push({ phase: 'split', activeLine: 5, lo, hi, mid, message: `Split [${lo}, ${hi}) at ${mid}.` })
    sortAndCount(lo, mid)
    sortAndCount(mid, hi)

    let j = mid
    push({ phase: 'count', activeLine: 7, lo, hi, mid, j, message: `Both halves are sorted. Start the right pointer at index ${mid}.` })
    for (let i = lo; i < mid; i++) {
      while (true) {
        if (j < hi && arr[i] > 2 * arr[j]) {
          push({ phase: 'count', activeLine: 9, lo, hi, mid, i, j, verdict: 'advance',
            message: `${arr[i]} > 2×${arr[j]} = ${2 * arr[j]}, so the right pointer moves past index ${j}.` })
          j++
        } else {
          const reason = j >= hi ? 'the right pointer reached the end of its half' : `${arr[i]} ≤ 2×${arr[j]} = ${2 * arr[j]}`
          push({ phase: 'count', activeLine: 9, lo, hi, mid, i, j, verdict: 'stop', message: `Stop: ${reason}.` })
          break
        }
      }
      const added = j - mid
      count += added
      push({ phase: 'count', activeLine: 10, lo, hi, mid, i, j, added,
        message: `${arr[i]} forms ${added} reverse pair${added === 1 ? '' : 's'} with the right half. Count is now ${count}.` })
    }

    const merged = []
    let a = lo
    let b = mid
    while (a < mid && b < hi) {
      if (arr[a] <= arr[b]) merged.push(arr[a++])
      else merged.push(arr[b++])
    }
    while (a < mid) merged.push(arr[a++])
    while (b < hi) merged.push(arr[b++])
    for (let k = 0; k < merged.length; k++) arr[lo + k] = merged[k]
    push({ phase: 'merge', activeLine: 11, lo, hi, mid, message: `Merged [${lo}, ${hi}) into sorted order: ${merged.join(', ')}.` })
  }

  push({ phase: 'start', activeLine: 12, lo: 0, hi: arr.length, message: 'Run the recursive count on the whole array.' })
  sortAndCount(0, arr.length)
  push({ phase: 'done', activeLine: 13, message: `Done. ${count} reverse pair${count === 1 ? '' : 's'}.` })
  return { input: nums, result: count, frames }
}

export const code = [
  'FUNCTION reversePairs(nums)',
  '  count ← 0',
  '  FUNCTION sortAndCount(lo, hi)',
  '    IF hi − lo ≤ 1 THEN RETURN',
  '    mid ← (lo + hi) / 2',
  '    sortAndCount(lo, mid) and sortAndCount(mid, hi)',
  '    j ← mid',
  '    FOR i FROM lo TO mid − 1',
  '      WHILE j < hi AND nums[i] > 2 × nums[j]: j ← j + 1',
  '      count ← count + (j − mid)',
  '    merge the two sorted halves back into nums',
  '  sortAndCount(0, length(nums))',
  '  RETURN count',
]

export const python = `def reverse_pairs(nums):
    count = 0
    def sort_and_count(lo, hi):
        nonlocal count
        if hi - lo <= 1:
            return
        mid = (lo + hi) // 2
        sort_and_count(lo, mid)
        sort_and_count(mid, hi)
        j = mid
        for i in range(lo, mid):
            while j < hi and nums[i] > 2 * nums[j]:
                j += 1
            count += j - mid
        merged = []
        a, b = lo, mid
        while a < mid and b < hi:
            if nums[a] <= nums[b]:
                merged.append(nums[a])
                a += 1
            else:
                merged.append(nums[b])
                b += 1
        merged.extend(nums[a:mid])
        merged.extend(nums[b:hi])
        nums[lo:hi] = merged
    sort_and_count(0, len(nums))
    return count`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 8, 7: 10, 8: 11, 9: 12, 10: 14, 11: 15, 12: 27, 13: 28 }
