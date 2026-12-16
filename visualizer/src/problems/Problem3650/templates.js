// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is Dijkstra on an enlarged graph: each directed edge gets a reversed copy at double cost.

const SIMILAR = [
  { number: 1368, title: 'Minimum Cost to Make at Least One Valid Path in a Grid', relation: 'similar_to', pattern: 'shortest path where a reversal costs extra' },
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra with a heap over weighted directed edges' },
];

const CODE = `import heapq

def min_cost_with_reversals(n, edges):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, 2 * w))        # reverse the edge: the reversed use costs double
    best = [float("inf")] * n
    best[0] = 0
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > best[u]:
            continue
        for v, w in adj[u]:
            if d + w < best[v]:
                best[v] = d + w
                heapq.heappush(heap, (best[v], v))
    return best[n - 1] if best[n - 1] < float("inf") else -1
`;

export const template = {
  category: 'Graph Search',
  pattern: 'Dijkstra on an enlarged graph',
  templateName: 'reversed-copy-dijkstra',
  title: 'Minimum cost path with edge reversals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Reversal cost', text: 'Change the reversed weight when reversal has a different price.' },
    { name: 'Use limit', text: 'Track how many reversals were used when the number is capped.' },
  ],
  patterns: [
    { name: 'Add the reverse edge', text: 'A reversal is just an extra edge, so the ordinary search covers it.' },
    { name: 'Settle by cost', text: 'The first pop of a node is its cheapest cost, so later pops are skipped.' },
  ],
};
