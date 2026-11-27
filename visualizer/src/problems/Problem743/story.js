// Problem 743 as one declarative story spec: code, Python, kinds and solve().
// Frames, line mapping, scene text and contract checks are all derived from this file.
import { defineStory } from '../../components/shared/graphStory/storyKit.js'
const code = [
  'function networkDelayTime(times, n, k) {',
  '  const graph = adjacency(times, n)',
  '  const dist = Array(n + 1).fill(Infinity); dist[k] = 0',
  '  const heap = new MinHeap([[0, k]])',
  '  while (heap.size) {',
  '    const [d, u] = heap.pop()',
  '    if (d > dist[u]) continue',
  '    for (const [v, w] of graph[u]) {',
  '      if (d + w < dist[v]) {',
  '        dist[v] = d + w',
  '        heap.push([dist[v], v]) } } }',
  '  const worst = Math.max(...dist.slice(1))',
  '  return worst === Infinity ? -1 : worst',
  '}',
]
const python = `import heapq
from math import inf

def adjacency(times, n):
    graph = [[] for _ in range(n + 1)]
    for u, v, w in times:
        graph[u].append((v, w))
    return graph

def network_delay_time(times, n, k):
    graph = adjacency(times, n)
    dist = [inf] * (n + 1); dist[k] = 0
    heap = [(0, k)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]: continue
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    worst = max(dist[1:])
    return -1 if worst == inf else worst`
const t = d => (d === Infinity ? 'unknown' : `time ${d}`)
export const story743 = defineStory({
  id: '743', family: 'dijkstra', code, python,
  state: ({ n, k }) => ({ dist: Array(n + 1).fill(Infinity).map((x, i) => (i === k ? 0 : x)), heap: [], settled: [] }),
  kinds: {
    seed:   { line: 'new MinHeap', py: 'heap = [', title: 'Seed the heap with the source', why: 'Only the source time is known; every other node waits for a route.',
              show: ({ input }) => `push (0, ${input.k})`, say: ({ input }) => `The heap starts with node ${input.k} at time 0.` },
    pop:    { line: 'heap.pop()', py: 'heappop', title: 'Take the earliest candidate', why: 'With non-negative delays, nothing still waiting can arrive earlier than the smallest entry.',
              show: ({ step }) => `pop (${step.d}, ${step.u})`, say: ({ step }) => `The smallest entry is node ${step.u} at time ${step.d}.` },
    stale:  { line: 'd > dist[u]', py: 'if d > dist[u]', title: 'Discard an outdated entry', why: 'A faster arrival for this node was already settled, so this entry describes a slower route.',
              show: ({ step }) => `${step.d} > dist[${step.u}] = ${step.dist[step.u]}`, say: ({ step }) => `That entry is out of date, because node ${step.u} was already reached at time ${step.dist[step.u]}, so we drop it.` },
    settle: { line: 'd > dist[u]', py: 'if d > dist[u]', title: 'Lock in the arrival time', why: 'It was the smallest live entry, so no later route can beat it.',
              show: ({ step }) => `settle ${step.u} at ${step.d}`, say: ({ step }) => `The entry is current, so node ${step.u} is final at time ${step.d}.` },
    keep:   { line: 'd + w < dist[v]', py: 'if d + w < dist[v]', title: 'Keep the existing time', why: 'The route through this node is not faster, so the neighbour keeps its best time.',
              show: ({ step }) => `${step.d}+${step.w} ≥ ${step.dist[step.v]}`, say: ({ step }) => `Going through node ${step.u} would take ${step.d + step.w}, which does not beat ${t(step.dist[step.v])} at node ${step.v}, so nothing changes.` },
    relax:  { line: 'dist[v] = d + w', py: 'dist[v] = d + w', title: 'Record the faster arrival', why: 'A shorter route was found, so the neighbour time improves.',
              show: ({ step }) => `dist[${step.v}]: ${step.old} → ${step.dist[step.v]}`, say: ({ step }) => `Going through node ${step.u} costs ${step.d} plus ${step.w}, which beats ${t(step.old)}, so node ${step.v} now arrives at time ${step.dist[step.v]}.` },
    push:   { line: 'heap.push', py: 'heappush', title: 'Queue the improved candidate', why: 'The new time must compete with the others; the old entry stays and is dropped later.',
              show: ({ step }) => `push (${step.dist[step.v]}, ${step.v})`, say: ({ step }) => `So node ${step.v} at time ${step.dist[step.v]} joins the heap.` },
    answer: { line: 'return worst', py: 'return -1', title: 'Read the slowest arrival', why: 'Every node hears the signal at its own shortest time, so the answer is the largest one.',
              show: ({ run }) => `answer ${run.result}`, say: ({ run }) => run.result < 0 ? 'Some node is never reached, so the answer is minus one.' : `The last node hears the signal at time ${run.result}.` },
    done:   { line: 'return worst', py: 'return -1', title: 'Return the answer', why: 'Every arrival time is final, so the function returns the answer.',
              show: ({ run }) => `return ${run.result}`, say: ({ run }) => `So the function returns ${run.result < 0 ? 'minus one' : run.result}.` },
  },
  solve({ n, k, times }, s, rec) {
    const graph = Array.from({ length: n + 1 }, () => [])
    for (const [u, v, w] of times) graph[u].push([v, w])
    const key = ([d, u]) => `${d}-${u}`
    s.heap.push([0, k]); rec('seed', { writes: ['heap'], transfer: { from: 'graph', to: 'heap', item: key([0, k]), operation: 'insert' } })
    while (s.heap.length) {
      s.heap.sort((a, b) => a[0] - b[0] || a[1] - b[1])
      const [d, u] = s.heap.shift()
      rec('pop', { writes: ['heap'], at: { d, u }, transfer: { from: 'heap', to: 'settled', item: key([d, u]), operation: 'remove' } })
      if (d > s.dist[u]) { rec('stale', { reads: ['dist'], at: { d, u } }); continue }
      s.settled.push(u); rec('settle', { reads: ['dist'], writes: ['settled'], at: { d, u } })
      for (const [v, w] of graph[u]) {
        if (d + w < s.dist[v]) {
          const old = s.dist[v]; s.dist[v] = d + w
          rec('relax', { reads: ['graph'], writes: ['dist'], at: { d, u, v, w, old } })
          s.heap.push([s.dist[v], v]); rec('push', { writes: ['heap'], at: { d, u, v, w }, transfer: { from: 'graph', to: 'heap', item: key([s.dist[v], v]), operation: 'insert' } })
        } else rec('keep', { reads: ['dist', 'graph'], at: { d, u, v, w } })
      }
    }
    const worst = Math.max(...s.dist.slice(1))
    const result = worst === Infinity ? -1 : worst
    rec('answer', { reads: ['dist'] })
    rec('done', { reads: ['dist'] })
    return result
  },
})
