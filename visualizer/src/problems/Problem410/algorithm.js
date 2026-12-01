// Binary search on the answer. For a candidate largest sum `mid`, a greedy left-to-right
// scan counts how many parts are needed. If at most k parts suffice, mid is feasible and the
// search moves left; otherwise it moves right.

export const phases = [
  { id: 'init', label: 'Search range', description: 'The answer lies between the largest element and the total sum.' },
  { id: 'check', label: 'Try a bound', description: 'Take the midpoint of the range as the candidate largest part sum, and start the first part.' },
  { id: 'place', label: 'Extend part', description: 'The next value still fits in the current part under the bound, so it joins that part.' },
  { id: 'cut', label: 'Start new part', description: 'The next value does not fit, so a new part starts with it.' },
  { id: 'feasible', label: 'Feasible', description: 'At most k parts were needed, so the bound works. Keep searching lower.' },
  { id: 'infeasible', label: 'Not feasible', description: 'More than k parts were needed, so the bound is too small. Search higher.' },
  { id: 'done', label: 'Answer', description: 'When the range closes, its left end is the smallest feasible bound.' },
]

// Official constraints (verified against the cached statement): 1 <= nums.length <= 1000,
// 0 <= nums[i] <= 10^6, and 1 <= k <= min(50, nums.length). The trace is capped for playback.
const VISUAL_LIMIT = 12

export function parseInput(text) {
  const lines = String(text ?? '').split('\n').map(line => line.trim()).filter(line => line !== '')
  if (lines.length < 2) throw new Error('Enter the numbers on the first line and k on the second line.')
  const nums = lines[0].replace(/^\[|\]$/g, '').split(',').map(part => part.trim()).filter(part => part !== '')
    .map(part => Number(part))
  if (nums.length === 0 || nums.some(value => !Number.isInteger(value) || value < 0 || value > 1000000)) {
    throw new Error('Each number must be an integer from 0 to 1000000.')
  }
  if (nums.length > 1000) throw new Error('The problem allows at most 1000 numbers.')
  const k = Number(lines[1])
  if (!Number.isInteger(k) || k < 1 || k > Math.min(50, nums.length)) {
    throw new Error('k must be an integer from 1 to min(50, number of values).')
  }
  if (nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} numbers for the playback.`)
  return { nums, k }
}

export function buildTrace({ nums, k }) {
  if (nums.length === 0) throw new Error('nums must not be empty.')
  const frames = []
  let lo = Math.max(...nums)
  let hi = nums.reduce((sum, value) => sum + value, 0)
  let mid = null
  let index = -1
  let current = 0
  let parts = 0
  let segments = []
  let feasible = null

  const push = fields => frames.push({
    lo,
    hi,
    mid,
    index,
    current,
    parts,
    k,
    feasible,
    segments: segments.map(segment => ({ ...segment })),
    why: null,
    compare: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: `Search bounds from ${lo} (largest value) to ${hi} (total sum).`,
    why: `We try a bound, split the array greedily, and repeat, halving the range each time, until lo and hi meet. The answer must be at least ${lo}, the largest single value, and at most ${hi}, the total.`,
    compare: { left: { label: 'Low bound', value: lo }, right: { label: 'High bound', value: hi }, op: lo < hi ? '<' : '==', verdict: lo < hi ? 'A range remains, so keep searching.' : 'The range is already closed.' } })

  while (lo < hi) {
    mid = lo + Math.floor((hi - lo) / 2)
    feasible = null
    index = -1
    current = 0
    parts = 1
    segments = [{ from: 0, to: 0 }]
    push({ phase: 'check', activeLine: 4, message: `Try bound ${mid}. Start the first part.`,
      why: `The midpoint ${mid} of [${lo}, ${hi}] is a candidate for the largest part sum. We test it by filling parts greedily from the left.` })

    nums.forEach((value, position) => {
      const before = current
      index = position
      if (current + value <= mid) {
        current += value
        segments[segments.length - 1].to = position + 1
        push({ phase: 'place', activeLine: 7, message: `${value} joins the current part (sum ${current} ≤ ${mid}).`,
          why: `Adding ${value} to the current part gives ${current}, which stays within the bound ${mid}. No new part is needed for this value.`,
          compare: { left: { label: 'Part sum', value: current }, right: { label: 'Bound', value: mid }, op: '<=', verdict: 'Within the bound, so the value joins.' } })
      } else {
        parts += 1
        current = value
        segments.push({ from: position, to: position + 1 })
        push({ phase: 'cut', activeLine: 8, message: `${value} would exceed ${mid}, so part ${parts} starts here.`,
          why: `Adding ${value} to the sum ${before} would reach ${before + value}, which is over the bound ${mid}. So the current part closes, and part ${parts} starts with ${value}.`,
          compare: { left: { label: 'Sum if added', value: before + value }, right: { label: 'Bound', value: mid }, op: '>', verdict: 'Over the bound, so a new part starts.' } })
      }
    })

    if (parts <= k) {
      feasible = true
      hi = mid
      push({ phase: 'feasible', activeLine: 9, message: `${parts} part${parts === 1 ? '' : 's'} ≤ ${k}, so ${mid} is feasible. Set hi = ${mid}.`,
        why: `${parts} part${parts === 1 ? '' : 's'} is enough, and the limit is ${k}. So ${mid} works, and a smaller bound might too, so we search lower by setting hi = ${mid}.`,
        compare: { left: { label: 'Parts needed', value: parts }, right: { label: 'Allowed parts k', value: k }, op: '<=', verdict: 'Within the limit, so the bound is feasible.' } })
    } else {
      feasible = false
      lo = mid + 1
      push({ phase: 'infeasible', activeLine: 10, message: `${parts} parts > ${k}, so ${mid} is too small. Set lo = ${mid + 1}.`,
        why: `${parts} parts is more than ${k}, so the bound ${mid} is too small. Every bound up to ${mid} would fail too, so we search higher by setting lo = ${mid + 1}.`,
        compare: { left: { label: 'Parts needed', value: parts }, right: { label: 'Allowed parts k', value: k }, op: '>', verdict: 'Too many parts, so the bound is too small.' } })
    }
  }

  push({ phase: 'done', activeLine: 11, message: `The search closed at ${lo}: the smallest feasible largest sum.`,
    why: `The loop stops here because lo has caught up with hi, so the range is a single value. That value, ${lo}, is the smallest bound that splits the array into at most ${k} parts.` })
  return { input: { nums, k }, result: lo, frames }
}

export const code = [
  'FUNCTION splitArray(nums, k)',
  '  lo ← largest value in nums, hi ← sum of nums',
  '  WHILE lo < hi',
  '    mid ← lo + floor((hi − lo) / 2)',
  '    parts ← 1, current ← 0',
  '    FOR EACH x IN nums',
  '      IF current + x ≤ mid THEN current ← current + x',
  '      ELSE parts ← parts + 1, current ← x',
  '    IF parts ≤ k THEN hi ← mid',
  '    ELSE lo ← mid + 1',
  '  RETURN lo',
]

export const python = `def split_array(nums, k):
    lo = max(nums)
    hi = sum(nums)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        parts = 1
        current = 0
        for x in nums:
            if current + x <= mid:
                current += x
            else:
                parts += 1
                current = x
        if parts <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 8, 7: 9, 8: 12, 9: 14, 10: 17, 11: 18 }
