// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses subtree sizes in one DFS to add each edge's contribution to the total.

const SIMILAR = [
  { number: 834, title: 'Sum of Distances in Tree', relation: 'similar_to', pattern: 'subtree sizes and a rerooting pass over tree edges' },
  { number: 2477, title: 'Minimum Fuel Cost to Reach the Capital', relation: 'similar_to', pattern: 'each tree edge is weighted by the subtree size beneath it' },
];

const CODE = `def total_interaction_cost(n, edges):
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    size = [1] * n
    total = 0

    def dfs(u, parent):
        nonlocal total
        for v in adj[u]:
            if v != parent:
                dfs(v, u)
                size[u] += size[v]
                # each edge is crossed by every pair split across it
                total += size[v] * (n - size[v])

    dfs(0, -1)
    return total
`;

export const template = {
  category: 'Tree',
  pattern: 'Edge contribution by subtree size',
  templateName: 'edge-subtree-contribution',
  title: 'Total sum of interaction cost in tree groups',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group rule', text: 'If groups are coloured, count contributions only between members of the same group.' },
    { name: 'Cost per pair', text: 'Multiply the edge contribution by the cost function the statement defines.' },
  ],
  patterns: [
    { name: 'Edge counting', text: 'Each edge is used by the pairs it separates, which is subtree size times the rest.' },
    { name: 'One DFS', text: 'Subtree sizes come from a single post-order pass.' },
  ],
};
