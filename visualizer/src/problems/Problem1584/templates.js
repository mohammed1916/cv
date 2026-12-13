// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is Prim's method on a complete graph: grow one tree, always attaching the cheapest outside point.

const SIMILAR = [
  { number: 1135, title: 'Connecting Cities With Minimum Cost', relation: 'variation_of', pattern: 'the same spanning-tree goal, but the edges are given explicitly instead of computed from coordinates' },
  { number: 1489, title: 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree', relation: 'similar_to', pattern: 'build the minimum spanning tree first, then test how each edge affects its total weight' },
  { number: 1319, title: 'Number of Operations to Make Network Connected', relation: 'similar_to', pattern: 'count how many links are needed to connect every component of a graph' },
];

const CODE = `def min_cost_connect_points(points):
    n = len(points)
    best = [float('inf')] * n
    best[0] = 0
    in_tree = [False] * n
    total = 0
    for _ in range(n):
        u = -1
        for v in range(n):
            if not in_tree[v] and (u == -1 or best[v] < best[u]):
                u = v
        in_tree[u] = True
        total += best[u]
        for v in range(n):
            if not in_tree[v]:
                d = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
                if d < best[v]:
                    best[v] = d
    return total
`;

export const template = {
  category: 'Graphs',
  pattern: 'Grow a minimum spanning tree by attaching the cheapest outside vertex',
  templateName: 'prim-cheapest-attach',
  title: 'Min cost to connect all points',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Edge weight rule', text: 'Replace the distance formula with any symmetric cost between two points; the attach-and-update loop stays the same.' },
    { name: 'Edge list input', text: 'When edges are given explicitly, either store them in an adjacency list for this loop or sort them and use Kruskal with a union-find structure.' },
    { name: 'Forced or banned edges', text: 'Pre-attach the forced edges before the loop, or skip banned pairs when updating the best costs.' },
  ],
  patterns: [
    { name: 'Cheapest crossing edge', text: 'Each step adds the cheapest edge that crosses from the tree to outside, which is safe for a minimum spanning tree.' },
    { name: 'Best known cost per vertex', text: 'Each outside vertex keeps only its cheapest link to the tree, so one update per vertex per step is enough.' },
    { name: 'Exactly n minus one joins', text: 'Every point except the starting one is attached exactly once, so the loop runs for all points and the total is the answer.' },
  ],
};
