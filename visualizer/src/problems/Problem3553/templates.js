// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree distance check: the cheapest subgraph joining three nodes has half the sum of their distances.

const SIMILAR = [
  { number: 1245, title: 'Tree Diameter', relation: 'similar_to', pattern: 'distances between nodes in a tree' },
  { number: 2846, title: 'Minimum Edge Weight Equilibrium Queries in a Tree', relation: 'similar_to', pattern: 'path queries on a weighted tree' },
];

const CODE = `from collections import deque

def tree_distances(n, edges, src):
    graph = {i: [] for i in range(n)}
    for u, v, w in edges:
        graph[u].append((v, w))
        graph[v].append((u, w))
    dist = [-1] * n
    dist[src] = 0
    queue = deque([src])
    while queue:
        u = queue.popleft()
        for v, w in graph[u]:
            if dist[v] < 0:
                dist[v] = dist[u] + w
                queue.append(v)
    return dist

def min_weight_three_nodes(n, edges, a, b, c):
    da = tree_distances(n, edges, a)
    db = tree_distances(n, edges, b)
    dc = tree_distances(n, edges, c)
    return (da[b] + da[c] + db[c]) // 2
`;

export const template = {
  category: 'Tree',
  pattern: 'Three-point tree distance',
  templateName: 'tree-three-point',
  title: 'Cheapest subgraph that joins three nodes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query count', text: 'Use lifting tables when many queries share the tree.' },
    { name: 'Node count', text: 'Change the number of required nodes when the subgraph joins more points.' },
    { name: 'Weights', text: 'Keep weights as integers so the halved sum is exact.' },
  ],
  patterns: [
    { name: 'Half the perimeter', text: 'Three points in a tree join at a centre, so the cost is half the sum of distances.' },
    { name: 'Distances from each root', text: 'One search from each query node gives the distances.' },
  ],
};
