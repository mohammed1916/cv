// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the Dijkstra with deadlines: a node is only accepted when it is reached before it disappears.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra with a heap of shortest arrival times' },
];

const CODE = `import heapq

def min_visit_times(n, edges, disappear, source):
    graph = [[] for _ in range(n)]
    for u, v, w in edges:
        graph[u].append((v, w))
        graph[v].append((u, w))
    best = [float("inf")] * n
    best[source] = 0
    heap = [(0, source)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > best[u]:
            continue
        for v, w in graph[u]:
            nd = d + w
            # a node can only be entered before it disappears
            if nd < best[v] and nd < disappear[v]:
                best[v] = nd
                heapq.heappush(heap, (nd, v))
    return [b if b != float("inf") else -1 for b in best]
`;

export const template = {
  category: 'Graphs',
  pattern: 'Shortest path with time limits',
  templateName: 'dijkstra-deadline',
  title: 'Minimum time to visit disappearing nodes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Deadline rule', text: 'Change the comparison when a node may be visited at its deadline.' },
    { name: 'Output', text: 'Change the return value when unreachable nodes need another marker.' },
  ],
  patterns: [
    { name: 'Heap by arrival', text: 'Settle nodes in order of arrival time.' },
    { name: 'Deadline prune', text: 'Drop any path that arrives after the node disappears.' },
  ],
};
