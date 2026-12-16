// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a rerooting pass on a tree: count the edges that point away from a root, then move the count across each edge.

const SIMILAR = [
  { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'move a tree count across edges' },
  { number: 2581, title: 'Count Number of Possible Root Nodes', relation: 'similar_to', pattern: 'count edges directed one way from a root' },
];

const CODE = `from collections import defaultdict

def min_edge_reversals(n, edges):
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append((v, 0))        # 0: the original direction, edge leaves u
        adj[v].append((u, 1))        # 1: the reverse direction, needs a flip
    answer = [0] * n
    seen = [False] * n
    stack = [0]
    seen[0] = True
    total = 0
    while stack:                     # count reversals needed to reach each node from 0
        u = stack.pop()
        for v, cost in adj[u]:
            if not seen[v]:
                seen[v] = True
                total += cost
                stack.append(v)
    return total
`;

export const template = {
  category: 'Tree',
  pattern: 'Directed edge count from a root',
  templateName: 'directed-edge-reroot',
  title: 'Minimum edge reversals so every node is reachable',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target node', text: 'Change the root; the same rerooting pass gives every node its answer.' },
    { name: 'Edge costs', text: 'Change the reversal cost when edges have weights.' },
  ],
  patterns: [
    { name: 'Two directions', text: 'Each undirected edge is stored once per direction with its flip cost.' },
    { name: 'Reroot by edge', text: 'Moving the root across an edge swaps its cost for the opposite one.' },
  ],
};
