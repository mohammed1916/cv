// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a BFS from every node: the shortest cycle through a node is found when BFS meets itself.

const SIMILAR = [
  { number: 1559, title: 'Detect Cycles in 2D Grid', relation: 'similar_to', pattern: 'search from each start and detect a return path' },
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'graph traversal that detects cycles' },
];

const CODE = `from collections import deque, defaultdict

def shortest_cycle(n, edges):
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    best = float("inf")
    for start in range(n):
        dist = {start: 0}
        parent = {start: -1}
        queue = deque([start])
        while queue:
            u = queue.popleft()
            for v in adj[u]:
                if v not in dist:
                    dist[v] = dist[u] + 1
                    parent[v] = u
                    queue.append(v)
                elif parent[u] != v:
                    best = min(best, dist[u] + dist[v] + 1)
    return best if best < float("inf") else -1
`;

export const template = {
  category: 'Graph',
  pattern: 'BFS from every node',
  templateName: 'bfs-meet-cycle',
  title: 'Shortest cycle in a graph',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Directed graph', text: 'Use directed edges and check for returning to the start instead.' },
    { name: 'Weighted edges', text: 'Replace BFS with Dijkstra when edges have weights.' },
  ],
  patterns: [
    { name: 'Meet point', text: 'Two BFS branches meeting at a non-tree edge close a cycle.' },
    { name: 'Try every source', text: 'The shortest cycle passes through some node, so start from each one.' },
  ],
};
