// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the time-expanded Dijkstra: each state carries the power left, and the earliest arrival is kept.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'earliest arrival with a heap' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'shortest route with a resource limit' },
];

const CODE = `import heapq

def min_time_with_power(n, edges, power, start, target):
    graph = [[] for _ in range(n)]
    for u, v, t, cost in edges:
        graph[u].append((v, t, cost))
    best = {}
    heap = [(0, start, power)]
    while heap:
        time, node, left = heapq.heappop(heap)
        if node == target:
            return time
        if (node, left) in best:
            continue
        best[(node, left)] = time
        for v, t, cost in graph[node]:
            if left >= cost:
                heapq.heappush(heap, (time + t, v, left - cost))
    return -1
`;

export const template = {
  category: 'Graphs',
  pattern: 'Earliest arrival with a resource',
  templateName: 'resource-dijkstra',
  title: 'Minimum time to reach target with limited power',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Resource', text: 'Change the resource that edges consume.' },
    { name: 'Edge cost', text: 'Use the travel time and resource cost given for each edge.' },
    { name: 'Refuel', text: 'Add a transition that restores the resource at a node.' },
  ],
  patterns: [
    { name: 'Resource state', text: 'A node with a resource level is a separate state.' },
    { name: 'Earliest first', text: 'The heap gives the earliest arrival first.' },
    { name: 'Goal test', text: 'Return the first time the target is popped.' },
  ],
};
