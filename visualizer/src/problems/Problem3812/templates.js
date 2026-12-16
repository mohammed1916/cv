// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a tree DP over the edges, where each node decides whether its parent edge is toggled.

const SIMILAR = [
  { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'tree structure reasoning over edges and degrees' },
  { number: 979, title: 'Distribute Coins in Binary Tree', relation: 'similar_to', pattern: 'settle each tree edge from the leaves upward' },
];

const CODE = `def min_edge_toggles(n, edges, target):
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)

    def dfs(u, parent):
        # returns (cost if u ends at 0, cost if u ends at 1) for its subtree
        c0, c1 = 0, float("inf")
        if target[u] == 1:
            c0, c1 = float("inf"), 0
        for v in adj[u]:
            if v == parent:
                continue
            v0, v1 = dfs(v, u)
            c0_new = min(c0 + min(v0, v1 + 1), float("inf"))
            c1_new = min(c1 + min(v1, v0 + 1), float("inf"))
            c0, c1 = c0_new, c1_new
        return c0, c1

    return min(dfs(0, -1))
`;

export const template = {
  category: 'Tree DP',
  pattern: 'Two states per node',
  templateName: 'tree-two-state-dp',
  title: 'Minimum edge toggles on a tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Toggle rule', text: 'Change the cost of a parent edge toggle to the statement rule.' },
    { name: 'Root', text: 'Choose the root the statement defines.' },
  ],
  patterns: [
    { name: 'Node states', text: 'Each node keeps the cheapest cost for each final value.' },
    { name: 'Merge children', text: 'Each child adds its cost, with one extra toggle if the parent state differs.' },
  ],
};
