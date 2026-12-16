// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the tree DP over children: each node keeps a best value for a chosen state.

const SIMILAR = [
  { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'tree DP with a take and skip state per node' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'return the best value from each subtree to its parent' },
];

const CODE = `def max_points(adj, coins, k):
    n = len(coins)
    order, parent = [], [-1] * n
    stack = [0]
    seen = [False] * n
    seen[0] = True
    while stack:                                # iterative DFS order
        u = stack.pop()
        order.append(u)
        for v in adj[u]:
            if not seen[v]:
                seen[v] = True
                parent[v] = u
                stack.append(v)
    best = [[0, 0] for _ in range(n)]           # [keep value, halve value] per node
    for u in reversed(order):
        keep = coins[u] - k
        halve = coins[u] // 2
        for v in adj[u]:
            if v != parent[u]:
                keep += best[v][0]
                halve += best[v][1]
        best[u] = [keep, halve]
    return max(best[0][0], best[0][1])
`;

export const template = {
  category: 'Trees',
  pattern: 'Tree DP with states per node',
  templateName: 'tree-dp-two-states',
  title: 'Maximum points after collecting coins from all nodes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'State count', text: 'Add a state for each choice the node can make.' },
    { name: 'Combine rule', text: 'Change how children merge into the parent, for example taking the best child.' },
  ],
  patterns: [
    { name: 'Post-order', text: 'Process children before the parent by reversing a DFS order.' },
    { name: 'Two states', text: 'Track the value when a node is used and when it is not.' },
  ],
};
