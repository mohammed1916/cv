export function parseInput(text) {
  const data = JSON.parse(text)
  const { k, nums, adds } = data ?? {}
  if (!Number.isInteger(k) || k < 1 || k > 200) throw new Error('k must be an integer from 1 to 200.')
  if (!Array.isArray(nums) || nums.length > 200 || nums.some(v => !Number.isInteger(v) || Math.abs(v) > 10000)) throw new Error('nums must be up to 200 integers with |v| ≤ 10,000.')
  if (nums.length < k - 1) throw new Error('nums must hold at least k − 1 values so every answer exists.')
  if (!Array.isArray(adds) || adds.length < 1 || adds.length > 200 || adds.some(v => !Number.isInteger(v) || Math.abs(v) > 10000)) throw new Error('adds must be 1–200 integers with |v| ≤ 10,000.')
  return { k, nums, adds }
}

export const code = `kthLargestStream(k, nums, adds):
  top = empty list of at most k values, kept in ascending order
  for each value in nums
    offer value to top
  results = empty list
  for each value in adds
    offer value to top
    append top[0] to results
  return results

offer value to top:
  if top holds fewer than k values, insert value and sort top ascending
  otherwise, if value is greater than top[0], remove top[0], insert value, and sort top ascending`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

// Keep only the k largest values seen so far, sorted ascending; the kth largest is the smallest kept value.
export function buildTrace({ k, nums, adds }) {
  let top = []
  const offer = v => {
    if (top.length < k) { top = [...top, v].sort((a, b) => a - b); return }
    if (v > top[0]) top = [...top.slice(1), v].sort((a, b) => a - b)
  }
  nums.forEach(offer)
  const frames = [{ phase: 'start', top: [...top], op: null, activeLine: L('for each value in nums'), pythonLine: 5,
    why: `We do this step and repeat it until every add is answered. First we keep only the ${k} largest of the starting values, because anything smaller can never be the kth largest.`,
    compare: null, message: `Keep the ${k} largest values from [${nums.join(', ')}].` }]
  const results = []
  adds.forEach((v, i) => {
    const full = top.length === k
    const smallest = top[0]
    const evicted = full && v > top[0] ? top[0] : null
    const kept = !full || v > top[0]
    offer(v)
    results.push(top[0])
    const why = kept ? (evicted === null ? `fewer than ${k} kept, so ${v} joins` : `${v} beats the smallest kept value ${evicted}, so ${evicted} is dropped`) : `${v} is not above the kth largest ${top[0]}, so it is ignored`
    const compare = full
      ? { left: { label: 'New value', value: v }, right: { label: 'Smallest kept', value: smallest }, op: kept ? '>' : '<=', verdict: kept ? 'Larger, so it replaces the smallest kept value.' : 'Not larger, so the kept values stay.' }
      : { left: { label: 'Kept values', value: top.length - (kept ? 1 : 0) }, right: { label: 'Slots (k)', value: k }, op: '<', verdict: 'Room is left, so the value joins.' }
    frames.push({ phase: 'add', top: [...top], op: i, value: v, kept, evicted, result: top[0], activeLine: L('append top[0] to results'), pythonLine: 18,
      why: `Add ${v}. ${full ? `The kth largest is the smallest of the ${k} kept values, ${smallest}.` : `Fewer than ${k} values are kept, so there is room.`} ${why.charAt(0).toUpperCase()}${why.slice(1)}. The answer for this add is ${top[0]}.`,
      compare, message: `add(${v}): ${why}. Kth largest is ${top[0]}.` })
  })
  frames.push({ phase: 'done', top: [...top], op: adds.length - 1, result: results, activeLine: L('return results'), pythonLine: 22,
    why: `The loop stops here because every value in adds has been offered and its answer recorded. Results: [${results.join(', ')}].`,
    compare: null, message: `Results: [${results.join(', ')}].` })
  return { input: { k, nums, adds }, result: results, frames }
}

export const python = `class KthLargest:
    def __init__(self, k, nums):
        self.k = k
        self.top = []
        for value in nums:
            self.offer(value)

    def offer(self, value):
        if len(self.top) < self.k:
            self.top.append(value)
            self.top.sort()
        elif value > self.top[0]:
            self.top[0] = value
            self.top.sort()

    def add(self, value):
        self.offer(value)
        return self.top[0]

def kth_largest_stream(k, nums, adds):
    stream = KthLargest(k, nums)
    return [stream.add(value) for value in adds]`
