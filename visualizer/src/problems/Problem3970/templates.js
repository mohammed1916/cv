// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the shortest path over expanded states: each state carries the current run length.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'shortest path with a heap over states' },
  { number: 1293, title: 'Shortest Path in a Grid with Obstacles Elimination', relation: 'similar_to', pattern: 'shortest path where state includes a remaining budget' },
];

const CODE = `import heapq

def shortest_with_run_limit(n, edges, k):
    graph = [[] for _ in range(n)]
    for u, v, w in edges:
        graph[u].append((v, w))
    dist = {}
    heap = [(0, 0, 1)]
    while heap:
        d, node, run = heapq.heappop(heap)
        if (node, run) in dist:
            continue
        dist[(node, run)] = d
        if node == n - 1:
            return d
        for nxt, w in graph[node]:
            new_run = run + 1 if run < k else 1
            heapq.heappush(heap, (d + w, nxt, new_run))
    return -1
`;

export const template = {
  category: 'Graphs',
  pattern: 'Shortest path with a state',
  templateName: 'run-state-dijkstra',
  title: 'Shortest path with at most k identical characters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'State', text: 'Add the run length or budget to the node state.' },
    { name: 'Limit rule', text: 'Change how the state moves when the limit is reached.' },
    { name: 'Costs', text: 'Keep the heap ordered by distance when edges have weights.' },
  ],
  patterns: [
    { name: 'Expanded states', text: 'Each node with each run length is a separate state.' },
    { name: 'Lazy heap', text: 'Skip states that have already been finalised.' },
    { name: 'Goal test', text: 'Return when the goal node is first popped.' },
  ],
};
