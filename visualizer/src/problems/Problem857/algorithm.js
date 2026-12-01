import { TracedHeap, heapView } from '../../components/shared/heapModel.js'
export function parseInput(text) {
  const v = JSON.parse(text)
  if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('Enter {"quality": [...], "wage": [...], "k": number}.')
  const { quality, wage, k } = v
  const okArr = a => Array.isArray(a) && a.every(x => Number.isInteger(x) && x >= 1 && x <= 10000)
  if (!okArr(quality) || !okArr(wage) || quality.length !== wage.length) throw new Error('quality and wage must be equal-length arrays of integers from 1 to 10000.')
  if (quality.length < 1 || quality.length > 30) throw new Error('Use 1 to 30 workers (visualization cap).')
  if (!Number.isInteger(k) || k < 1 || k > quality.length) throw new Error('k must be an integer between 1 and the number of workers.')
  return { quality, wage, k }
}

export function buildTrace({ quality, wage, k }) {
  const workers = quality.map((q, i) => ({ id: i, q, w: wage[i] }))
  workers.sort((a, b) => a.w * b.q - b.w * a.q)
  const heap = new TracedHeap((a, b) => b - a, { order: 'max' })
  let sumQ = 0, best = Infinity, bestIdx = -1
  const frames = []
  const f = (phase, activeLine, message, extra = {}) => frames.push({ phase, activeLine, message, index: -1, heap: [...heap.data], heapState: heapView(heap, { title: 'Max-heap of qualities in the group (root = largest)' }).heap, sumQ, best: Number.isFinite(best) ? best : null, bestIdx, cost: null, ...extra })
  f('start', 2, 'Sort workers by wage / quality. When worker i has the highest ratio in the group, everyone is paid at that ratio.', { pythonLine: 5, why: 'We do this step and repeat it for each worker in ratio order until all workers are read. The workers are sorted by wage divided by quality, so each new worker sets the pay ratio for the group.' })
  f('sort', 2, `Sorted order (worker id: quality, wage): ${workers.map(x => `${x.id}: ${x.q},${x.w}`).join(' | ')}`, { pythonLine: 5, why: 'Sorting by ratio fixes the order. Each worker is considered as the one whose wage ratio sets the pay for everyone in the group, so the ratios must be read from lowest to highest.' })
  workers.forEach((x, i) => {
    heap.push(x.q); sumQ += x.q
    f('add', 5, `Worker ${x.id} (quality ${x.q}, ratio ${(x.w / x.q).toFixed(3)}) joins; it is the highest ratio so far. Quality sum ${sumQ}.`, { pythonLine: 11, index: i, why: `Worker ${x.id} joins the heap with quality ${x.q}, and the quality sum rises to ${sumQ}. Its ratio ${(x.w / x.q).toFixed(3)} is the highest so far, so it sets the pay ratio for everyone currently in the heap.` })
    if (heap.size > k) {
      const removed = heap.pop(); sumQ -= removed
      f('evict', 7,`More than ${k} workers: drop the largest quality ${removed}, which is the most expensive to pay at this ratio. Quality sum ${sumQ}.`, { pythonLine: 13, index: i, why: `The heap now holds more than ${k} workers, so the loop backtracks one step: the largest quality ${removed} leaves the heap because it is the most costly to pay at this ratio. The heap is back to ${k} workers.`, compare: { left: { label: 'Workers in heap', value: k + 1 }, right: { label: 'Allowed', value: k }, op: '>', verdict: 'Too many, so the largest quality is removed.' } })
    }
    if (heap.size === k) {
      const cost = sumQ * x.w / x.q
      const prevBest = best
      const improved = cost < best
      if (improved) { best = cost; bestIdx = i }
      f('cost', 9,`Group of ${k}: cost = ${sumQ} * ${x.w}/${x.q} = ${cost.toFixed(5)}. ${improved ? 'New best.' : 'Not better than the best so far.'}`, { pythonLine: 15, index: i, cost, why: `With exactly ${k} workers in the heap, the cost is the quality sum ${sumQ} times the ratio ${x.w}/${x.q}. This cost is compared with the best cost seen so far.`, compare: { left: { label: 'Cost here', value: Number(cost.toFixed(5)) }, right: { label: 'Best before', value: Number.isFinite(prevBest) ? Number(prevBest.toFixed(5)) : 'none' }, op: improved ? '<' : '>=', verdict: improved ? 'Cheaper, so it becomes the best.' : 'Not cheaper, so the best stays.' } })
    }
  })
  f('done', 10,`Minimum cost to hire ${k} workers: ${best.toFixed(5)}.`, { pythonLine: 16, index: workers.length - 1, why: `The loop stops here because every worker has been considered. The smallest cost recorded, ${best.toFixed(5)}, is the answer.` })
  return { input: { quality, wage, k }, sorted: workers, result: best, frames }
}

export const code = `function mincostToHireWorkers(quality, wage, k)
  pair each worker's quality with its wage, then sort the workers by wage / quality ascending
  create an empty max-heap of qualities, set sumQ to 0 and best to infinity
  for each worker (q, w) in sorted order
    push q onto the heap and add q to sumQ
    if the heap holds more than k workers then
      remove the largest quality from the heap and subtract it from sumQ
    if the heap holds exactly k workers then
      set best to the smaller of best and sumQ * w / q
  return best`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `from fractions import Fraction
import heapq

def mincost_to_hire_workers(quality, wage, k):
    workers = sorted(zip(quality, wage), key=lambda x: Fraction(x[1], x[0]))
    heap = []
    sum_q = 0
    best = float('inf')
    for q, w in workers:
        heapq.heappush(heap, -q)
        sum_q += q
        if len(heap) > k:
            sum_q += heapq.heappop(heap)
        if len(heap) == k:
            best = min(best, sum_q * w / q)
    return best
`
