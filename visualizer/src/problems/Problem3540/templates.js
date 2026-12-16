// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a shortest-path search over (house, queries reached), taking the cheapest route that hits them in order.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra over a weighted graph' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'shortest path with an extra count in the state' },
];

const CODE = `import heapq

def min_time_to_visit(n, edges, order):
    # state: (house, number of queries done); cost is the travel time so far
    graph = {i: [] for i in range(n)}
    for u, v, w in edges:
        graph[u].append((v, w))
        graph[v].append((u, w))
    target = len(order)
    dist = {(0, 0): 0}
    heap = [(0, 0, 0)]
    while heap:
        cost, u, done = heapq.heappop(heap)
        if dist.get((u, done), float("inf")) < cost:
            continue
        if done == target:
            return cost
        for v, w in graph[u]:
            nd = done + (1 if v == order[done] else 0)
            if cost + w < dist.get((v, nd), float("inf")):
                dist[(v, nd)] = cost + w
                heapq.heappush(heap, (cost + w, v, nd))
    return -1
`;

export const template = {
  category: 'Graph',
  pattern: 'Dijkstra with progress in the state',
  templateName: 'dijkstra-progress-state',
  title: 'Shortest tour that visits targets in order',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Order rule', text: 'Change the progress test when targets may be visited in any order.' },
    { name: 'Cost', text: 'Change the edge weight when the travel cost differs.' },
    { name: 'Start', text: 'Change the start node when the tour begins elsewhere.' },
  ],
  patterns: [
    { name: 'Progress in state', text: 'The state holds how far the ordered list has been reached.' },
    { name: 'Dijkstra order', text: 'The cheapest state is always expanded first.' },
  ],
};
