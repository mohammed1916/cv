// Prefix sums turn weights into consecutive intervals of a total range. A random target in
// [0, total) lands in exactly one interval, found by binary search. Index i is returned with
// probability w[i] / total because its interval has exactly w[i] integers.

export const phases = [
  { id: 'init', label: 'Start', description: 'Receive the weights; nothing is summed yet.' },
  { id: 'compute_prefix', label: 'Prefix sums', description: 'Add each weight to a running total. Index i owns the interval from the previous prefix (inclusive) up to prefix[i] (exclusive).' },
  { id: 'pick_start', label: 'Draw target', description: 'Draw a target in [0, total - 1] and set the search range to all indices.' },
  { id: 'binary_search', label: 'Search', description: 'Halve the range: if prefix[mid] is greater than the target, the answer is mid or earlier; otherwise it is later.' },
  { id: 'pick_result', label: 'Result', description: 'lo is the first index whose prefix is greater than the target.' },
  { id: 'done', label: 'Complete', description: 'Return the picked index.' },
]

// Official constraints: 1 <= w.length <= 10^4 and 1 <= w[i] <= 10^5.
// The visual cap of 12 weights is a visual limit so the interval bar stays readable.
export const VISUAL_LIMIT = 12

export function parseInput(text) {
  let weights
  try {
    weights = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of positive integers, for example [2,7,1].')
  }
  if (!Array.isArray(weights) || weights.length === 0) throw new Error('w must be a non-empty array.')
  if (weights.length > 10000) throw new Error('w may contain at most 10000 weights.')
  if (!weights.every(weight => Number.isInteger(weight) && weight >= 1 && weight <= 100000)) {
    throw new Error('Every weight must be an integer from 1 to 100000.')
  }
  if (weights.length > VISUAL_LIMIT) throw new Error(`Visual limit: use at most ${VISUAL_LIMIT} weights so the intervals stay readable.`)
  return weights
}

// A demonstration draw: a fixed target inside [0, total - 1] so the trace is deterministic.
// pickIndex() would draw this target uniformly at random.
export function demoTarget(total) {
  return Math.min(total - 1, Math.floor(total * 0.37))
}

export function traceForTarget(weights, target) {
  const frames = []
  const prefix = []
  let total = 0
  let lo = 0
  let hi = 0
  let mid = null

  const push = fields => frames.push({
    prefix: [...prefix], weights, total, target, lo, hi, mid, index: null, ...fields,
  })

  push({ phase: 'init', activeLine: 1, why: `We will pick an index by turning the weights into one line of integers. Here there are ${weights.length} weights and nothing is summed yet.`, message: `Weights ${weights.join(', ')}: build prefix sums first.` })

  for (let i = 0; i < weights.length; i++) {
    total += weights[i]
    prefix.push(total)
    push({ phase: 'compute_prefix', activeLine: 2, why: `Index ${i} has weight ${weights[i]}, so it owns ${weights[i]} integers. Its prefix is the running total ${total}.`, message: `prefix[${i}] = ${total}: index ${i} owns integers ${i === 0 ? 0 : prefix[i - 1]} to ${total - 1}.` })
  }

  lo = 0
  hi = weights.length - 1
  push({ phase: 'pick_start', activeLine: 4, why: `The total is ${total}, so the target is one whole number in [0, ${total - 1}]. Every integer in that range belongs to exactly one index. The demo target is ${target}.`, message: `Target ${target} is drawn from [0, ${total - 1}]. Search indices ${lo}..${hi}.` })

  push({ phase: 'binary_search', activeLine: 5, why: `The search keeps a range lo..hi that must contain the answer. It starts as all indices, lo = ${lo} and hi = ${hi}, and it halves each round.`, message: `Search range lo = ${lo}, hi = ${hi}.` })
  while (lo < hi) {
    mid = Math.floor((lo + hi) / 2)
    push({ phase: 'binary_search', activeLine: 7, why: `The middle of ${lo}..${hi} is ${mid}. Its prefix ${prefix[mid]} tells us whether the target lies before or after this index's interval.`, message: `mid = ${mid}: prefix[${mid}] = ${prefix[mid]}.` })
    if (prefix[mid] > target) {
      hi = mid
      push({ phase: 'binary_search', activeLine: 8, compare: { left: { label: `prefix[${mid}]`, value: prefix[mid] }, right: { label: 'target', value: target }, op: '>', verdict: 'The target is before this interval, so the answer is mid or earlier.' }, why: `${prefix[mid]} is greater than ${target}, so the answer is at mid or earlier. hi moves to ${hi}.`, message: `${prefix[mid]} > ${target}, so the answer is mid or earlier: hi = ${hi}.` })
    } else {
      lo = mid + 1
      push({ phase: 'binary_search', activeLine: 8, compare: { left: { label: `prefix[${mid}]`, value: prefix[mid] }, right: { label: 'target', value: target }, op: '<=', verdict: 'The target is past this interval, so the answer is later.' }, why: `${prefix[mid]} is at most ${target}, so index ${mid} ends before the target. lo moves to ${lo}.`, message: `${prefix[mid]} <= ${target}, so the answer is later: lo = ${lo}.` })
    }
    mid = null
  }

  push({ phase: 'pick_result', activeLine: 9, lo, hi, index: lo, why: `The loop stops here because lo = ${lo} equals hi = ${hi}: only one index is left, and it is the first prefix above the target.`, message: `Target ${target} falls in index ${lo}'s interval.` })
  push({ phase: 'done', activeLine: 9, lo, hi, index: lo, why: `Return index ${lo}. Its interval contains the target ${target}, so each index is picked in proportion to its weight.`, message: `Done. Picked index ${lo}.` })
  return { input: weights, target, result: lo, frames }
}

export function buildTrace(weights) {
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  return traceForTarget(weights, demoTarget(total))
}

export const code = [
  'FUNCTION Solution(w)',
  '  prefix ← running sums of w; total ← last prefix value',
  'FUNCTION pickIndex()',
  '  target ← random integer in [0, total − 1]',
  '  lo ← 0; hi ← length(prefix) − 1',
  '  WHILE lo < hi',
  '    mid ← floor((lo + hi) / 2)',
  '    IF prefix[mid] > target THEN hi ← mid ELSE lo ← mid + 1',
  '  RETURN lo',
]

export const python = `import random
class Solution:
    def __init__(self, w):
        self.prefix = []
        total = 0
        for weight in w:
            total += weight
            self.prefix.append(total)
        self.total = total
    def pick_index(self, target=None):
        if target is None:
            target = random.randrange(self.total)
        lo, hi = 0, len(self.prefix) - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if self.prefix[mid] > target:
                hi = mid
            else:
                lo = mid + 1
        return lo`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 8, 3: 10, 4: 12, 5: 13, 6: 14, 7: 15, 8: 16, 9: 20 }
