// Merge sort over prefix sums. For prefix sums S[0..n], a range sum nums[a..b-1] equals
// S[b] - S[a], so we count pairs a < b with lower <= S[b] - S[a] <= upper. While each half
// is sorted, two moving pointers count the matches across the halves, then the halves merge.
// The old version enumerated all pairs; this trace shows the merge-sort counting instead.

// Visual limit (not an official bound): the trace shows at most this many numbers.
export const VISUAL_LIMIT = 16

export const phases = [
  { id: 'init', label: 'Prefix sums', description: 'Build S, where S[0] = 0 and S[i] is the sum of the first i numbers.' },
  { id: 'split', label: 'Split', description: 'Split the sorted-to-be segment S[lo:hi] at mid and sort each half first.' },
  { id: 'count', label: 'Count across halves', description: 'For each left prefix, move two pointers over the sorted right half to count right prefixes in range.' },
  { id: 'merge', label: 'Merge', description: 'Merge the two sorted halves so the parent level sees a sorted segment.' },
  { id: 'done', label: 'Complete', description: 'Return the number of range sums inside [lower, upper].' },
]

export const code = [
  'FUNCTION countRangeSum(nums, lower, upper)',
  '  S ← prefix sums of nums, with S[0] = 0',
  '  RETURN countSorted(S, 0, length(S))',
  'FUNCTION countSorted(S, lo, hi)',
  '  IF hi - lo <= 1 THEN RETURN 0',
  '  mid ← floor((lo + hi) / 2)',
  '  total ← countSorted(S, lo, mid) + countSorted(S, mid, hi)',
  '  k ← mid; j ← mid',
  '  FOR i FROM lo TO mid - 1',
  '    WHILE k < hi AND S[k] - S[i] < lower: k ← k + 1',
  '    WHILE j < hi AND S[j] - S[i] <= upper: j ← j + 1',
  '    total ← total + (j - k)',
  '  merge sorted S[lo:mid] and S[mid:hi] back into S[lo:hi]',
  '  RETURN total',
]

export const python = `def count_range_sum(nums, lower, upper):
    s = [0]
    for x in nums:
        s.append(s[-1] + x)
    def count_sorted(lo, hi):
        if hi - lo <= 1:
            return 0
        mid = (lo + hi) // 2
        total = count_sorted(lo, mid) + count_sorted(mid, hi)
        k = j = mid
        for i in range(lo, mid):
            while k < hi and s[k] - s[i] < lower:
                k += 1
            while j < hi and s[j] - s[i] <= upper:
                j += 1
            total += j - k
        merged = []
        a, b = lo, mid
        while a < mid or b < hi:
            if b >= hi or (a < mid and s[a] <= s[b]):
                merged.append(s[a])
                a += 1
            else:
                merged.append(s[b])
                b += 1
        s[lo:hi] = merged
        return total
    return count_sorted(0, len(s))`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 28, 4: 5, 5: 6, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12, 11: 14, 12: 16, 13: 17, 14: 27 }

// Official bounds (checked against the local statement): 1 <= nums.length <= 10^5,
// -2^31 <= nums[i] <= 2^31 - 1, -10^5 <= lower <= upper <= 10^5. The visual limit is stricter.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use { "nums": [integers], "lower": integer, "upper": integer }.')
  }
  const { nums, lower, upper } = data ?? {}
  if (!Array.isArray(nums) || !Number.isInteger(lower) || !Number.isInteger(upper)) {
    throw new Error('Use { "nums": [integers], "lower": integer, "upper": integer }.')
  }
  if (nums.length < 1) throw new Error('nums needs at least one number.')
  if (!nums.every(value => Number.isInteger(value) && value >= -(2 ** 31) && value <= 2 ** 31 - 1)) {
    throw new Error('Each number must be an integer from -2^31 to 2^31 - 1.')
  }
  if (lower < -1e5 || upper > 1e5 || lower > upper) throw new Error('Need -10^5 <= lower <= upper <= 10^5.')
  if (nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: this trace shows at most ${VISUAL_LIMIT} numbers.`)
  return { nums: [...nums], lower, upper }
}

export function buildTrace({ nums, lower, upper }) {
  const frames = []
  const s = [0]
  for (const value of nums) s.push(s[s.length - 1] + value)
  let count = 0
  let pairs = 0
  const push = fields => frames.push({ lo: null, hi: null, mid: null, i: null, k: null, j: null, pairs, count, s: [...s], why: null, compare: null, ...fields })

  push({ phase: 'init', activeLine: 2,
    why: `We do this step and repeat it until every segment of prefix sums is split down to single values and counted. First we list the prefix sums, because each range sum is a difference of two of them.`,
    message: `Prefix sums: ${s.join(', ')}.` })

  function countSorted(lo, hi) {
    if (hi - lo <= 1) return 0
    const mid = Math.floor((lo + hi) / 2)
    push({ phase: 'split', lo, hi, mid, activeLine: 6,
      why: `Split S[${lo}:${hi}] at mid ${mid}. Both halves must be counted and sorted before their cross pairs can be counted.`,
      message: `Split S[${lo}:${hi}] at mid ${mid}: sort the left half, then the right half.` })
    let total = countSorted(lo, mid) + countSorted(mid, hi)
    let k = mid
    let j = mid
    for (let i = lo; i < mid; i++) {
      while (k < hi && s[k] - s[i] < lower) k++
      while (j < hi && s[j] - s[i] <= upper) j++
      const added = j - k
      total += added
      count += added
      pairs = added
      const stopped = j < hi
      push({ phase: 'count', lo, hi, mid, i, k, j, activeLine: 12,
        why: `For left prefix S[${i}] = ${s[i]}, the right prefixes that work have S[b] - ${s[i]} between ${lower} and ${upper}. The pointers move past the values that are too small or too large, leaving S[${k}:${j}].`,
        compare: stopped ? { left: { label: `S[${j}] - S[${i}]`, value: s[j] - s[i] }, right: { label: 'Upper', value: upper }, op: '>', verdict: 'Above the upper bound, so this and every larger right prefix is out.' } : null,
        message: added > 0
          ? `Left prefix S[${i}] = ${s[i]}: right prefixes S[${k}:${j}] give ${added} range sum(s) in [${lower}, ${upper}].`
          : `Left prefix S[${i}] = ${s[i]}: no right prefix gives a range sum in [${lower}, ${upper}].` })
    }
    pairs = 0
    const merged = []
    let a = lo
    let b = mid
    while (a < mid || b < hi) {
      if (b >= hi || (a < mid && s[a] <= s[b])) merged.push(s[a++])
      else merged.push(s[b++])
    }
    for (let p = lo; p < hi; p++) s[p] = merged[p - lo]
    push({ phase: 'merge', lo, hi, mid, activeLine: 13,
      why: `Both halves of S[${lo}:${hi}] are sorted now. Merging them gives one sorted run, which the parent level needs for its own counting.`,
      message: `Merged S[${lo}:${hi}] into sorted order: ${merged.join(', ')}.` })
    return total
  }

  const result = countSorted(0, s.length)
  push({ phase: 'done', activeLine: 14,
    why: `The loop stops here because every split has been counted and merged. The total of ${result} is the number of range sums inside [${lower}, ${upper}].`,
    message: `There are ${result} range sums in [${lower}, ${upper}].` })
  return { input: { nums: [...nums], lower, upper }, result, frames }
}
