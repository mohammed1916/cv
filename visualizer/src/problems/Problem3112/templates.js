// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra with a heap' },
    { number: 1514, title: 'Path with Maximum Probability', relation: 'similar_to', pattern: 'best path with a priority queue' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Deadline', text: 'Reject an arrival that reaches a node at or after its disappearance time.' },
    { name: 'Multiple edges', text: 'Keep the smallest travel time between each pair of nodes.' },
  ],
  patterns: [
    { name: 'Heap of times', text: 'Always expand the earliest arrival.' },
    { name: 'Skip dead nodes', text: 'An arrival at or after the node disappearance time is not allowed.' },
  ],
};
