// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the shortest-path-from-each-start method: run a shortest path search from every start node.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'shortest path from one source with a heap' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'cheapest route with a limit on steps' },
];

const CODE = `import heapq

def min_cost_from_each_start(n, edges):
    graph = [[] for _ in range(n)]
    for u, v, w in edges:
        graph[u].append((v, w))
        graph[v].append((u, w))
    answers = []
    for s in range(n):
        dist = [float("inf")] * n
        dist[s] = 0
        heap = [(0, s)]
        while heap:
            d, u = heapq.heappop(heap)
            if d > dist[u]:
                continue
            for v, w in graph[u]:
                if d + w < dist[v]:
                    dist[v] = d + w
                    heapq.heappush(heap, (dist[v], v))
        answers.append(dist)
    return answers
`;

export const template = {
  category: 'Graphs',
  pattern: 'Shortest path from every start',
  templateName: 'dijkstra-each-start',
  title: 'Minimum cost from each start',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Edge cost', text: 'Change the weight stored with each edge.' },
    { name: 'Directed edges', text: 'Add only one direction when the edges are one-way.' },
    { name: 'Answer shape', text: 'Keep only the value for the requested target to save memory.' },
  ],
  patterns: [
    { name: 'Heap relaxation', text: 'Pop the closest node and relax its edges.' },
    { name: 'Stale entries', text: 'Skip heap entries that are larger than the best known distance.' },
    { name: 'Repeat per start', text: 'Running one search per start is simple when the graph is small.' },
  ],
};
