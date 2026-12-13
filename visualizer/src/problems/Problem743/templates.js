// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-source shortest path method: a min-heap of (distance, node) pairs,
// relaxing outgoing edges and skipping heap entries that are already out of date.

const SIMILAR = [
  { number: 1514, title: 'Path with Maximum Probability', relation: 'variation_of', pattern: 'the same best-first search, but the edge values are multiplied and the best value is the largest one' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'shortest costs on a weighted directed graph, with an extra limit on the number of edges used' },
  { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'a best-first search over a grid where the cost of a path is the largest step, not the sum' },
];

const CODE = `import heapq

def network_delay_time(times, n, k):
    graph = [[] for _ in range(n + 1)]
    for u, v, w in times:
        graph[u].append((v, w))

    best = [float('inf')] * (n + 1)
    best[k] = 0
    heap = [(0, k)]
    while heap:
        dist, node = heapq.heappop(heap)
        if dist > best[node]:
            continue
        for nxt, weight in graph[node]:
            candidate = dist + weight
            if candidate < best[nxt]:
                best[nxt] = candidate
                heapq.heappush(heap, (candidate, nxt))

    answer = max(best[1:])
    return -1 if answer == float('inf') else answer
`;

export const template = {
  category: 'Graph',
  pattern: 'Single-source shortest path with a min-heap',
  templateName: 'dijkstra-min-heap',
  title: 'Network delay time',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Path measure', text: 'Change how a route is combined (sum, product, or largest edge) and the relaxation step changes with it; the heap order follows the same rule.' },
    { name: 'Stop limit', text: 'Add a count of edges used to the heap state when the route may use only a fixed number of hops, so the same node can be kept with more than one budget.' },
    { name: 'Answer rule', text: 'Return the farthest distance, a single target distance, or -1 when some node is unreachable; the search itself stays the same.' },
  ],
  patterns: [
    { name: 'Settle the closest first', text: 'The heap always yields the smallest known distance, so when a node is popped its distance is final for non-negative weights.' },
    { name: 'Skip stale entries', text: 'A node can be pushed several times; an entry whose distance is larger than the best known value is ignored when it is popped.' },
    { name: 'Relax outgoing edges', text: 'Each popped node tries to improve the distance of its neighbours, and only an improvement is pushed back onto the heap.' },
  ],
};
