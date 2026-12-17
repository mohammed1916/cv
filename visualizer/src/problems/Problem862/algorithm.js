import { StackqLog, stackqView } from '../../components/shared/stackqModel.js'

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Use a JSON object.')
  const { nums, k } = data
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 100 || !nums.every(v => Number.isInteger(v) && v >= -10000 && v <= 10000)) {
    throw new Error('Use 1-100 integers between -10000 and 10000.')
  }
  if (!Number.isInteger(k) || k < 1 || k > 1000000) throw new Error('k must be a positive target no greater than one million.')
  return { nums, k }
}

// Prefix sums turn "sum of nums[a..b)" into prefix[b] - prefix[a]. The deque holds candidate start
// boundaries whose prefixes increase: a satisfied front is recorded and dropped, a dominated back is dropped.
export function buildTrace({ nums, k }) {
  const prefix = [0]
  for (const value of nums) prefix.push(prefix.at(-1) + value)
  const log = new StackqLog()
  const deque = log.lane('candidate starts (boundary: prefix)', 'deque', b => `${b}: ${prefix[b]}`)
  const frames = [{
    sequence: nums, index: -1, metrics: { k, best: 'none' }, output: prefix, outputIndex: -1,
    phase: 'start', activeLine: 1,
    message: `Find the shortest nonempty subarray with sum at least ${k}. Negatives break a plain sliding window, so work with prefix sums.`,
  }]
  let best = Infinity
  let bestSpan = null
  for (let i = 0; i < prefix.length; i++) {
    const notes = []
    let line = 4
    while (deque.length && prefix[i] - prefix[deque.front()] >= k) {
      const start = deque.front()
      const length = i - start
      if (length < best) { best = length; bestSpan = [start, i - 1] }
      notes.push(`boundary ${start} satisfied (${prefix[i]} - ${prefix[start]} >= ${k}), length ${length}`)
      deque.popFront(`prefix ${prefix[i]} - ${prefix[start]} >= ${k}: the span is long enough, and later ends only make it longer.`)
      line = 5
    }
    while (deque.length && prefix[deque.back()] >= prefix[i]) {
      notes.push(`dropped dominated boundary ${deque.back()} (prefix ${prefix[deque.back()]} >= ${prefix[i]})`)
      deque.pop(`prefix ${prefix[deque.back()]} is at least ${prefix[i]}, so the newer boundary beats it with a shorter span.`)
      if (line === 4) line = 7
    }
    deque.push(i, `boundary ${i} is a new candidate start.`)
    const marks = {}
    if (bestSpan) for (let j = bestSpan[0]; j <= bestSpan[1]; j++) marks[j] = 'best'
    const front = deque.front()
    frames.push({
      sequence: nums,
      index: i - 1,
      marks,
      window: i > 0 && front < i ? [front, i - 1] : undefined,
      table: deque.items.map(b => [b, prefix[b]]),
      tableHeaders: ['Candidate start boundary', 'Prefix sum'],
      tableCaption: 'Deque contents (prefix sums strictly increase from front to back)',
      output: prefix,
      outputIndex: i,
      stackq: stackqView(log).stackq,
      metrics: { boundary: i, prefix: prefix[i], best: Number.isFinite(best) ? best : 'none' },
      phase: 'update', activeLine: line === 4 ? 9 : line,
      message: `Boundary ${i} (prefix ${prefix[i]}). ${notes.length ? notes.join('; ') + '. ' : 'No front start qualifies and none is dominated. '}Then append boundary ${i}.`,
    })
  }
  const result = Number.isFinite(best) ? best : -1
  frames.push({ ...frames.at(-1), phase: 'done', activeLine: 11, result, message: result === -1 ? 'No span ever reached k, so return -1.' : `The shortest qualifying subarray has length ${result}.` })
  return { input: { nums, k }, result, frames }
}

export const phases = [
  { id: 'start', label: 'Set up', description: 'Build prefix sums including the empty prefix so every range sum is a difference.' },
  { id: 'inspect', label: 'Decide', description: 'Keep candidate starts with increasing prefix sums; a satisfied front is recorded then dropped, a dominated back is dropped.' },
  { id: 'update', label: 'Process a boundary', description: 'Pop qualifying fronts while recording lengths, pop dominated backs, then append the boundary.' },
  { id: 'done', label: 'Return', description: 'Return the shortest recorded length or -1.' },
]

export const code = `const prefix = [0]
for (const v of nums) prefix.push(prefix.at(-1) + v)
const dq = []; let best = Infinity
for (let i = 0; i < prefix.length; i++) {
  while (dq.length && prefix[i] - prefix[dq[0]] >= k)
    best = Math.min(best, i - dq.shift())
  while (dq.length && prefix[dq.at(-1)] >= prefix[i])
    dq.pop()
  dq.push(i)
}
return best === Infinity ? -1 : best`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def shortestSubarray(nums, k):
    from collections import deque
    prefix = [0]
    for value in nums:
        prefix.append(prefix[-1] + value)
    candidates, best = deque(), len(nums) + 1
    for index, total in enumerate(prefix):
        while candidates and total - prefix[candidates[0]] >= k:
            best = min(best, index - candidates.popleft())
        while candidates and prefix[candidates[-1]] >= total:
            candidates.pop()
        candidates.append(index)  # step: deque
    return best if best <= len(nums) else -1  # step: return`
