// Prefix sums with a first-seen map. A span from index a+1 to i sums to k exactly when
// prefix[i] - prefix[a] = k, so the earliest index for each prefix value gives the longest span.

// Visual limit (not an official bound): the trace shows at most this many numbers.
export const VISUAL_LIMIT = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'Remember prefix sum 0 at index -1, with prefix 0 and best length 0.' },
  { id: 'extend', label: 'Extend prefix', description: 'Add the current number to the running prefix sum.' },
  { id: 'lookup', label: 'Look up', description: 'Check whether the prefix sum prefix - k was seen earlier; if so, the span after it sums to k.' },
  { id: 'remember', label: 'Remember', description: 'Store the prefix sum only at its first index, so later matches are as long as possible.' },
  { id: 'done', label: 'Complete', description: 'Return the longest span found, or 0 when no span sums to k.' },
]

export const code = [
  'FUNCTION maxSubArrayLen(nums, k)',
  '  first ← {0: -1}; prefix ← 0; best ← 0',
  '  FOR i FROM 0 TO length(nums) - 1',
  '    prefix ← prefix + nums[i]',
  '    IF prefix - k IS IN first THEN best ← max(best, i - first[prefix - k])',
  '    IF prefix IS NOT IN first THEN first[prefix] ← i',
  '  RETURN best',
]

export const python = `def max_sub_array_len(nums, k):
    first = {0: -1}
    prefix = 0
    best = 0
    for i, value in enumerate(nums):
        prefix += value
        if prefix - k in first:
            best = max(best, i - first[prefix - k])
        if prefix not in first:
            first[prefix] = i
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 9, 7: 11 }

// Input is JSON: { "nums": [integers], "k": integer }. The official bounds were not
// recovered for this problem, so only the shape and the visual limit are checked here.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use { "nums": [integers], "k": integer }.')
  }
  if (!data || !Array.isArray(data.nums) || !data.nums.every(Number.isInteger) || !Number.isInteger(data.k)) {
    throw new Error('Use { "nums": [integers], "k": integer }.')
  }
  if (data.nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: this trace shows at most ${VISUAL_LIMIT} numbers.`)
  return { nums: [...data.nums], k: data.k }
}

export function buildTrace({ nums, k }) {
  const frames = []
  const first = new Map([[0, -1]])
  let prefix = 0
  let best = 0
  let bestSpan = null
  let needed = null
  let matchIndex = null

  const push = fields => frames.push({
    i: null, value: null, needed, matchIndex, prefix, best, bestSpan,
    first: [...first.entries()], ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: 'An empty prefix before the first number has sum 0, so a span that starts at index 0 can be matched against it.', message: 'Prefix 0 occurs before index 0, so it is first seen at index -1.' })

  nums.forEach((value, i) => {
    prefix += value
    needed = prefix - k
    matchIndex = null
    push({ phase: 'extend', i, value, activeLine: 4, why: `Adding ${value} makes the prefix sum up to index ${i} equal ${prefix}; a span ending here sums to k when an earlier prefix equals ${needed}.`, message: `Index ${i}: prefix becomes ${prefix}.` })

    if (first.has(needed)) {
      matchIndex = first.get(needed)
      const length = i - matchIndex
      const previousBest = best
      if (length > best) {
        best = length
        bestSpan = { start: matchIndex + 1, end: i }
        push({ phase: 'lookup', i, value, activeLine: 5,
          compare: { left: { label: 'length', value: length }, right: { label: 'best', value: previousBest }, op: '>', verdict: 'new longest span' },
          why: `The span from ${matchIndex + 1} to ${i} has length ${length}, and that is longer than the best ${previousBest}, so it becomes the best.`,
          message: `Prefix ${needed} was first seen at ${matchIndex}, so [${matchIndex + 1}, ${i}] sums to ${k}. Best length is now ${best}.` })
      } else {
        push({ phase: 'lookup', i, value, activeLine: 5,
          compare: { left: { label: 'length', value: length }, right: { label: 'best', value: best }, op: '≤', verdict: 'best stays' },
          why: `The span from ${matchIndex + 1} to ${i} has length ${length}, which is not longer than the best ${best}, so the best stays.`,
          message: `Prefix ${needed} was first seen at ${matchIndex}, giving length ${length}, which does not beat ${best}.` })
      }
    } else {
      push({ phase: 'lookup', i, value, activeLine: 5, why: `Prefix ${needed} has not appeared before, so no earlier index can start a span with sum ${k} that ends here.`, message: `No earlier prefix equals ${needed}, so no span ends at ${i}.` })
    }

    if (!first.has(prefix)) {
      first.set(prefix, i)
      push({ phase: 'remember', i, value, activeLine: 6, why: `Prefix ${prefix} is new, and the earliest index is the one that gives the longest future span, so index ${i} is stored.`, message: `Prefix ${prefix} is new: remember index ${i}.` })
    } else {
      push({ phase: 'remember', i, value, activeLine: 6, why: `Prefix ${prefix} already has an earlier index ${first.get(prefix)}, which gives longer spans, so it is not replaced.`, message: `Prefix ${prefix} was already seen at ${first.get(prefix)}; keep the earlier index.` })
    }
    needed = null
    matchIndex = null
  })

  push({ phase: 'done', i: null, activeLine: 7, why: 'Every index has been checked, so the longest matching span is known.', message: best > 0 ? `The longest span with sum ${k} has length ${best}.` : `No span sums to ${k}, so the answer is 0.` })
  return { input: { nums: [...nums], k }, result: best, frames }
}
