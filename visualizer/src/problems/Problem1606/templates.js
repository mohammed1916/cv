// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-heap simulation: free servers wait in order and busy ones return by finish time.

const SIMILAR = [
  { number: 1834, title: 'Single-Threaded CPUs', relation: 'similar_to', pattern: 'a heap of ready tasks ordered by arrival' },
  { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'a heap of end times of busy slots' },
  { number: 621, title: 'Task Scheduler', relation: 'general_pattern', pattern: 'a priority queue that releases workers in turn' },
];

const CODE = `import bisect
import heapq

def busiest_servers(k, arrival, load):
    handled = [0] * k
    free = list(range(k))             # sorted free server ids
    busy = []                         # heap of (finish time, server id)
    for i, t in enumerate(arrival):
        while busy and busy[0][0] <= t:
            _, s = heapq.heappop(busy)
            bisect.insort(free, s)
        if not free:
            continue
        j = bisect.bisect_left(free, i % k)
        if j == len(free):
            j = 0
        s = free.pop(j)
        handled[s] += 1
        heapq.heappush(busy, (t + load[i], s))
    best = max(handled)
    return [s for s in range(k) if handled[s] == best]
`;

export const template = {
  category: 'Heap',
  pattern: 'Two ordered pools for busy and free workers',
  templateName: 'two-pool-worker-simulation',
  title: 'Servers that handled the most requests',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pool size', text: 'Change the number of workers; the free list grows and shrinks with it.' },
    { name: 'Selection rule', text: 'Change the search for the next free worker when the preference differs.' },
    { name: 'Ties', text: 'Keep every worker tied for the top count, in id order.' },
  ],
  patterns: [
    { name: 'Release before assign', text: 'Free every worker whose job finished before taking the next request.' },
    { name: 'Sorted free pool', text: 'A sorted list lets the search find the next free id in order.' },
    { name: 'Heap for finish times', text: 'The earliest finish is always at the top of the heap.' },
  ],
};
