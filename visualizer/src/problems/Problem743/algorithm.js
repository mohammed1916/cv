// Dijkstra from the source: settle the nearest unsettled node, then relax its outgoing edges.
export const phases = [
  { id: 'init', label: 'Start', description: 'Build adjacency lists. The source is at distance 0; every other node is unknown (∞).' },
  { id: 'push_source', label: 'Seed heap', description: 'Put the source on the min-heap as (0, source).' },
  { id: 'pop', label: 'Pop nearest', description: 'Take the heap entry with the smallest tentative distance.' },
  { id: 'stale', label: 'Skip stale', description: 'This entry is older than the best known distance, so discard it.' },
  { id: 'edge', label: 'Check edge', description: 'Compare the route through the current node with the neighbour’s current distance.' },
  { id: 'relax', label: 'Relax', description: 'The new route is shorter, so store it as the neighbour’s distance.' },
  { id: 'push', label: 'Push candidate', description: 'Push the improved distance onto the heap.' },
  { id: 'finish', label: 'Read answer', description: 'Every reachable node is settled. The answer is the largest distance, or -1 if a node stays unknown.' },
  { id: 'done', label: 'Complete', description: 'Return the answer.' },
]

// Official constraints (checked against the local statement record):
// 1 <= k <= n <= 100, 1 <= u, v <= n, u != v, 0 <= w <= 100, and each (u, v) pair appears once.
// Boundary case kept on purpose: an empty edge list is accepted for n = 1.
// Visual limit: each step stores a full snapshot, so the trace covers at most 200 edges.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object with n, k and times.')
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Enter a JSON object with n, k and times.')
  const { n, k, times } = value
  if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('n must be an integer from 1 to 100.')
  if (!Number.isInteger(k) || k < 1 || k > n) throw new Error(`k must be an integer from 1 to ${n}.`)
  if (!Array.isArray(times)) throw new Error('times must be an array of [u, v, w] edges.')
  if (times.length > 200) throw new Error('Visual limit: the step trace covers at most 200 edges.')
  const seen = new Set()
  times.forEach((edge, index) => {
    if (!Array.isArray(edge) || edge.length !== 3 || !edge.every(item => Number.isInteger(item))) {
      throw new Error(`Edge ${index} must be [u, v, w] with integer values.`)
    }
    const [u, v, w] = edge
    if (u < 1 || u > n || v < 1 || v > n) throw new Error(`Edge ${index} endpoints must be from 1 to ${n}.`)
    if (u === v) throw new Error(`Edge ${index} must join two different nodes.`)
    if (w < 0 || w > 100) throw new Error(`Edge ${index} weight must be from 0 to 100.`)
    const key = `${u},${v}`
    if (seen.has(key)) throw new Error(`The edge ${u}→${v} appears more than once.`)
    seen.add(key)
  })
  return { n, k, times: times.map(([u, v, w]) => [u, v, w]) }
}

const show = distance => (distance === Infinity ? '∞' : String(distance))
const byKey = (a, b) => a[0] - b[0] || a[1] - b[1]

export function buildTrace(input) {
  const { n, k, times } = input
  const graph = Array.from({ length: n + 1 }, () => [])
  for (const [u, v, w] of times) graph[u].push([v, w])

  const dist = Array(n + 1).fill(Infinity)
  dist[k] = 0
  const heap = []
  const settled = []
  const frames = []

  // Every frame copies the state it needs, so earlier frames never see later changes.
  const snap = fields => frames.push({
    ...fields,
    dist: dist.slice(1).map(value => (value === Infinity ? null : value)),
    heap: heap.map(([d, u]) => [d, u]),
    settled: [...settled],
  })

  snap({ phase: 'init', activeLine: 3, node: null, edge: null, candidate: null,
    message: `Start at node ${k} with distance 0. Every other node is ∞.` })
  heap.push([0, k])
  snap({ phase: 'push_source', activeLine: 4, node: null, edge: null, candidate: null,
    message: `Push (0, ${k}) onto the min-heap.` })

  while (heap.length > 0) {
    heap.sort(byKey)
    const [d, u] = heap.shift()
    snap({ phase: 'pop', activeLine: 6, node: u, edge: null, candidate: null,
      message: `Pop (${d}, ${u}): the nearest entry in the heap.` })

    if (d > dist[u]) {
      snap({ phase: 'stale', activeLine: 7, node: u, edge: null, candidate: null,
        message: `Stale entry: ${d} > dist[${u}] = ${dist[u]}, so skip it.` })
      continue
    }

    settled.push(u)
    settled.sort((a, b) => a - b)
    for (const [v, w] of graph[u]) {
      const candidate = dist[u] + w
      snap({ phase: 'edge', activeLine: 9, node: u, edge: [u, v, w], candidate,
        message: `Edge ${u}→${v} (weight ${w}): candidate ${candidate} against dist[${v}] = ${show(dist[v])}.` })
      if (candidate < dist[v]) {
        dist[v] = candidate
        snap({ phase: 'relax', activeLine: 10, node: u, edge: [u, v, w], candidate,
          message: `Relax: dist[${v}] becomes ${candidate}.` })
        heap.push([candidate, v])
        heap.sort(byKey)
        snap({ phase: 'push', activeLine: 11, node: u, edge: [u, v, w], candidate,
          message: `Push (${candidate}, ${v}) onto the heap.` })
      }
    }
  }

  const reached = dist.slice(1)
  const unreachable = reached.some(value => value === Infinity)
  const result = unreachable ? -1 : Math.max(...reached)
  snap({ phase: 'finish', activeLine: 12, node: null, edge: null, candidate: null,
    message: unreachable ? 'At least one node stays ∞, so the answer is -1.' : `Largest distance is ${result}.` })
  snap({ phase: 'done', activeLine: 13, node: null, edge: null, candidate: null,
    message: `Return ${result}.` })
  return { input, result, frames }
}

export const code = [
  'FUNCTION networkDelayTime(times, n, k)',
  '  graph ← adjacency lists built from times',
  '  dist[i] ← ∞ for every node i; dist[k] ← 0',
  '  heap ← [(0, k)]',
  '  WHILE heap is not empty',
  '    (d, u) ← pop the smallest entry',
  '    IF d > dist[u] THEN continue',
  '    FOR EACH (v, w) IN graph[u]',
  '      IF dist[u] + w < dist[v] THEN',
  '        dist[v] ← dist[u] + w',
  '        push (dist[v], v) onto heap',
  '  worst ← max(dist) over nodes 1..n',
  '  RETURN -1 if worst is ∞, otherwise worst',
]

export const python = `import heapq
from collections import defaultdict

def network_delay_time(times, n, k):
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))
    dist = {node: float('inf') for node in range(1, n + 1)}
    dist[k] = 0
    heap = [(0, k)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(heap, (dist[v], v))
    worst = max(dist.values())
    return -1 if worst == float('inf') else worst`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 4, 2: 5, 3: 8, 4: 10, 5: 11, 6: 12, 7: 13, 8: 15, 9: 16, 10: 17, 11: 18, 12: 19, 13: 20 }
