// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs Dijkstra with a state that records whether the one excluded maximum edge has been used.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra over weighted edges with a priority queue' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'shortest path with an extra state for a limited resource' },
];

const CODE = `import heapq

def min_distance_excluding_max_edge(n, edges, src, dst):
    adj = [[] for _ in range(n)]
    for a, b, w in edges:
        adj[a].append((b, w))
        adj[b].append((a, w))
    # state: (cost, node, skipped) where skipped marks that the heaviest edge is free
    heaviest = max(w for _, _, w in edges)
    dist = {}
    heap = [(0, src, 0)]
    while heap:
        d, u, used = heapq.heappop(heap)
        if (u, used) in dist:
            continue
        dist[(u, used)] = d
        for v, w in adj[u]:
            if w == heaviest and not used:
                heapq.heappush(heap, (d, v, 1))
            else:
                heapq.heappush(heap, (d + w, v, used))
    return min(dist.get((dst, 0), float("inf")), dist.get((dst, 1), float("inf")))
`;

export const template = {
  category: 'Shortest Path',
  pattern: 'Dijkstra with a free-edge flag',
  templateName: 'dijkstra-flag-state',
  title: 'Minimum distance excluding one maximum weighted edge',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Excluded edge', text: 'If one specific edge is excluded instead, mark that edge by index.' },
    { name: 'Flag count', text: 'Use a counter in place of a flag if more than one edge may be skipped.' },
  ],
  patterns: [
    { name: 'Extra state', text: 'Doubling the state with a flag lets one shortest path use the free edge.' },
    { name: 'Lazy heap', text: 'Stale heap entries are skipped when the state is already settled.' },
  ],
};
