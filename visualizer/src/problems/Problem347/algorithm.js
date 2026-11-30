// Bucket sort by frequency: count values, place each value in the bucket of its count,
// then scan buckets from the highest count down until k values are collected.

export const phases = [
  { id: 'count', label: 'Count', description: 'Tally how many times each value appears.' },
  { id: 'buckets', label: 'Bucket', description: 'Place each distinct value in the bucket whose index equals its count.' },
  { id: 'collect', label: 'Collect', description: 'Scan buckets from the highest count down and append each value to the result.' },
  { id: 'found', label: 'Reached k', description: 'The result holds k values, so stop scanning.' },
  { id: 'done', label: 'Complete', description: 'Return the collected values.' },
]

// Official constraints: 1 <= nums.length <= 10^5, -10^4 <= nums[i] <= 10^4, 1 <= k <= distinct count,
// and the answer is unique. VISUAL LIMIT (not an official rule): at most 20 numbers are drawn.
export const VISUAL_MAX_LENGTH = 20

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as {"nums": [1,1,2], "k": 1}.')
  }
  if (!parsed || !Array.isArray(parsed.nums) || parsed.nums.length === 0) throw new Error('"nums" must be a non-empty array.')
  if (!parsed.nums.every(Number.isInteger)) throw new Error('"nums" must contain integers.')
  const distinct = new Set(parsed.nums).size
  if (!Number.isInteger(parsed.k) || parsed.k < 1 || parsed.k > distinct) {
    throw new Error(`"k" must be an integer from 1 to the number of distinct values (${distinct}).`)
  }
  if (parsed.nums.length > VISUAL_MAX_LENGTH) {
    throw new Error(`Visual limit: this diagram draws at most ${VISUAL_MAX_LENGTH} numbers. The official length is larger.`)
  }
  return { nums: [...parsed.nums], k: parsed.k }
}

export function buildTrace({ nums, k }) {
  const frames = []
  const counts = new Map()
  for (const value of nums) counts.set(value, (counts.get(value) ?? 0) + 1)
  const countList = () => [...counts].map(([value, count]) => ({ value, count }))

  const buckets = Array.from({ length: nums.length + 1 }, () => [])
  const snapshot = (fields) => ({
    nums, k, counts: countList(), buckets: buckets.map(b => [...b]), result: [...result],
    activeFreq: null, activeValue: null, ...fields,
  })
  const result = []

  frames.push(snapshot({ phase: 'count', activeLine: 2, why: `We count how often each value appears. There are ${nums.length} numbers and ${counts.size} distinct values, so each value gets one count.`, compare: null, message: `Counted ${counts.size} distinct values.` }))

  for (const [value, count] of counts) {
    buckets[count].push(value)
    frames.push(snapshot({ phase: 'buckets', activeLine: 4, why: `${value} appears ${count} time${count === 1 ? '' : 's'}, so it goes in bucket ${count}. Buckets are indexed by count, which lets us read the most frequent values first.`, compare: null, activeFreq: count, activeValue: value,
      message: `${value} appears ${count} time${count === 1 ? '' : 's'}: place it in bucket ${count}.` }))
  }

  let reached = false
  for (let f = nums.length; f >= 1 && !reached; f--) {
    for (const value of buckets[f]) {
      result.push(value)
      frames.push(snapshot({ phase: 'collect', activeLine: 8, why: `Bucket ${f} is the highest bucket that is not yet read, and it holds ${value}. Appending it keeps the result in frequency order.`, compare: { left: { label: 'Collected so far', value: result.length }, right: { label: 'k', value: k }, op: result.length === k ? '=' : '≠', verdict: result.length === k ? 'Enough collected.' : 'Not enough yet, so keep scanning.' }, activeFreq: f, activeValue: value,
        message: `Bucket ${f} holds ${value}: append it (${result.length} of ${k}).` }))
      if (result.length === k) {
        frames.push(snapshot({ phase: 'found', activeLine: 9, why: `The loop stops here because the result holds k = ${k} values. Lower buckets are not needed, so the scan ends.`, compare: null, activeFreq: f, activeValue: value,
          message: `Collected ${k} values, so stop.` }))
        reached = true
        break
      }
    }
  }

  frames.push(snapshot({ phase: 'done', activeLine: 10, why: `The function returns here. The result holds ${result.length} value${result.length === 1 ? '' : 's'}, in order of frequency.`, compare: null, message: `Result: [${result.join(', ')}].` }))
  return { input: { nums, k }, result: [...result], frames }
}

export const code = [
  'FUNCTION topKFrequent(nums, k)',
  '  count ← frequency of each value in nums',
  '  buckets ← empty lists for counts 0..length(nums)',
  '  FOR EACH (value, c) IN count',
  '    APPEND value TO buckets[c]',
  '  result ← empty list',
  '  FOR f FROM length(nums) DOWN TO 1',
  '    FOR EACH value IN buckets[f]: APPEND value TO result',
  '      IF length(result) = k THEN RETURN result',
  '  RETURN result',
]

export const python = `from collections import Counter

def top_k_frequent(nums, k):
    count = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for value, c in count.items():
        buckets[c].append(value)
    result = []
    for f in range(len(nums), 0, -1):
        for value in buckets[f]:
            result.append(value)
            if len(result) == k:
                return result
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 11, 9: 12, 10: 14 }
