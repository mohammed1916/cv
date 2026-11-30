// Bucket sort by value: with n values, n buckets of width ceil(range / (n - 1)) are enough.
// The largest gap is never inside one bucket (within-bucket gaps are smaller than the bucket
// width), so only each bucket's minimum and the previous bucket's maximum need comparing.

export const phases = [
  { id: 'init', label: 'Plan buckets', description: 'Find lo and hi, then choose a bucket width and n empty buckets.' },
  { id: 'fill', label: 'Place value', description: 'Put each value into its bucket and keep that bucket’s minimum and maximum.' },
  { id: 'empty', label: 'Empty bucket', description: 'The bucket holds no values, so it cannot end a gap. Skip it.' },
  { id: 'scan', label: 'Compare gap', description: 'Gap = this bucket’s minimum minus the largest value seen before it.' },
  { id: 'done', label: 'Complete', description: 'Return the largest gap found. A single value gives 0.' },
]

// Official constraints (verified against local-reference/leetcode/raw): 1 <= nums.length <= 10^5,
// 0 <= nums[i] <= 10^9. Visual limit (not an official constraint): the trace view draws at
// most 64 values, because every frame stores a full snapshot of the buckets.
export const VISUAL_TRACE_LIMIT = 64

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of integers, for example [3,6,9,1].')
  }
  if (!Array.isArray(values)) throw new Error('Input must be a JSON array.')
  if (values.length < 1 || values.length > 100000) throw new Error('nums must have between 1 and 100000 values.')
  values.forEach((value, index) => {
    if (!Number.isInteger(value) || value < 0 || value > 1e9) throw new Error(`nums[${index}] must be an integer from 0 to 10^9.`)
  })
  if (values.length > VISUAL_TRACE_LIMIT) {
    throw new Error(`Visual trace limit: this view traces up to ${VISUAL_TRACE_LIMIT} values (the official limit is larger).`)
  }
  return Object.freeze([...values])
}

export function buildTrace(nums) {
  const frames = []
  const n = nums.length
  const push = fields => frames.push({
    n, lo: null, hi: null, size: null, buckets: [], bucket: null, x: null, best: 0, prevMax: null, values: nums, result: null, ...fields,
    why: fields.why ?? null,
    compare: fields.phase === 'scan'
      ? { left: { label: 'Bucket minimum', value: fields.gap + fields.prevMax }, right: { label: 'Previous maximum', value: fields.prevMax }, op: '>=', verdict: `The gap is ${fields.gap}, so the best is ${fields.best}.` }
      : null,
  })

  if (n < 2) {
    push({ phase: 'done', activeLine: 2, result: 0, why: `The function stops here because there are only ${n} value(s), so no two neighbours exist and the answer is 0.`, message: 'Fewer than two values, so the answer is 0.' })
    return { input: nums, result: 0, frames }
  }

  const lo = Math.min(...nums)
  const hi = Math.max(...nums)
  const size = Math.max(1, Math.ceil((hi - lo) / (n - 1)))
  const buckets = Array.from({ length: n }, () => null)
  const snapshot = () => buckets.map(bucket => (bucket ? [...bucket] : null))
  push({ phase: 'init', activeLine: 5, lo, hi, size, buckets: snapshot(), why: `We do this step and repeat it until every value is placed in a bucket, then compare neighbouring buckets. Here lo = ${lo} and hi = ${hi}, so ${n} buckets of width ${size} cover the range; the largest gap cannot fit inside one bucket of that width.`, message: `lo = ${lo}, hi = ${hi}, bucket width ${size}, ${n} buckets.` })

  for (const x of nums) {
    const index = Math.floor((x - lo) / size)
    buckets[index] = buckets[index] ? [Math.min(buckets[index][0], x), Math.max(buckets[index][1], x)] : [x, x]
    push({ phase: 'fill', activeLine: 8, lo, hi, size, bucket: index, x, buckets: snapshot(), why: `${x} has offset ${x - lo} from lo, and ${x - lo} / ${size} puts it in bucket ${index}. That bucket keeps only its own min and max, which is all the later gap check needs.`, message: `${x} goes to bucket ${index}: min ${buckets[index][0]}, max ${buckets[index][1]}.` })
  }

  let best = 0
  let prevMax = lo
  for (let index = 0; index < n; index++) {
    if (buckets[index] === null) {
      push({ phase: 'empty', activeLine: 11, lo, hi, size, bucket: index, best, prevMax, buckets: snapshot(), why: `Bucket ${index} is empty, so it has no minimum and cannot end a gap. The loop skips it and keeps prev max at ${prevMax}.`, message: `Bucket ${index} is empty: skip.` })
      continue
    }
    const [bucketMin, bucketMax] = buckets[index]
    const gap = bucketMin - prevMax
    best = Math.max(best, gap)
    push({ phase: 'scan', activeLine: 12, lo, hi, size, bucket: index, best, prevMax, gap, buckets: snapshot(), why: `Bucket ${index} starts at ${bucketMin}, and the largest value before it is ${prevMax}. The gap ${bucketMin} − ${prevMax} = ${gap} is a candidate, so best becomes ${best}.`, message: `Bucket ${index}: gap ${bucketMin} − ${prevMax} = ${gap}, best = ${best}.` })
    prevMax = bucketMax
  }
  push({ phase: 'done', activeLine: 14, lo, hi, size, bucket: null, best, prevMax, buckets: snapshot(), result: best, why: `The loop stops here because every bucket has been visited. The best gap across all neighbouring non-empty buckets is ${best}.`, message: `Largest gap = ${best}.` })
  return { input: nums, result: best, frames }
}

export const code = [
  'FUNCTION maximumGap(nums)',
  '  IF length(nums) < 2 THEN RETURN 0',
  '  lo ← min(nums), hi ← max(nums), n ← length(nums)',
  '  size ← max(1, ceil((hi − lo) / (n − 1)))',
  '  create n empty buckets, each with min and max unset',
  '  FOR EACH x IN nums',
  '    b ← floor((x − lo) / size)',
  '    bucket[b].min ← min(bucket[b].min, x); bucket[b].max ← max(bucket[b].max, x)',
  '  best ← 0, prevMax ← lo',
  '  FOR EACH bucket IN ORDER',
  '    IF bucket is empty THEN continue',
  '    best ← max(best, bucket.min − prevMax)',
  '    prevMax ← bucket.max',
  '  RETURN best',
]

export const python = `def maximum_gap(nums):
    if len(nums) < 2:
        return 0
    lo, hi = min(nums), max(nums)
    n = len(nums)
    size = max(1, (hi - lo + n - 2) // (n - 1))
    mins = [None] * n
    maxs = [None] * n
    for x in nums:
        b = (x - lo) // size
        mins[b] = x if mins[b] is None else min(mins[b], x)
        maxs[b] = x if maxs[b] is None else max(maxs[b], x)
    best = 0
    prev_max = lo
    for b in range(n):
        if mins[b] is None:
            continue
        best = max(best, mins[b] - prev_max)
        prev_max = maxs[b]
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 9, 7: 10, 8: 11, 9: 13, 10: 15, 11: 16, 12: 18, 13: 19, 14: 20 }
