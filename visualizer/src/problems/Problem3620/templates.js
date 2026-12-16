// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a shortest-path search over only the usable edges, where the cost of a path is bounded by a budget.

const SIMILAR = [
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'shortest path with a limit on the number of hops' },
  { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'shortest path where the largest step is the cost' },
];

const CODE = `import heapq

def best_recovery_cost(online, edges, k):
    usable = [(u, v, c) for u, v, c in edges if online[u] and online[v]]
    adj = [[] for _ in online]
    for u, v, c in usable:
        adj[u].append((v, c))
    best = [float("inf")] * len(online)
    best[0] = 0
    heap = [(0, 0)]
    while heap:
        cost, u = heapq.heappop(heap)
        if cost > best[u]:
            continue
        for v, c in adj[u]:
            if cost + c < best[v]:
                best[v] = cost + c
                heapq.heappush(heap, (best[v], v))
    return best[-1] if best[-1] <= k else -1
`;

export const template = {
  category: 'Graph Search',
  pattern: 'Shortest path over usable edges with a budget',
  templateName: 'usable-edge-budget-path',
  title: 'Network recovery pathways',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Path cost', text: 'Change the cost rule when a path is measured by its largest edge or by a product.' },
    { name: 'Budget', text: 'Compare the cost with k in the last step, or prune states above k during the search.' },
  ],
  patterns: [
    { name: 'Filter first', text: 'Edges that cannot be used are removed before the search starts.' },
    { name: 'Stop early', text: 'Once a node is popped, its cheapest cost is final.' },
  ],
};
