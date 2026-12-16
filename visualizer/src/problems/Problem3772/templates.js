// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs a tree DP: each node decides whether to take its own value or pass its children's best.

const SIMILAR = [
  { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'tree DP with a take and skip state at each node' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'post-order tree DP that drops negative branches' },
];

const CODE = `def max_subgraph_score(n, edges, score):
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)

    def dfs(u, parent):
        take = score[u]               # best value when u is kept
        skip = 0                      # best value when u is not kept
        for v in adj[u]:
            if v == parent:
                continue
            child_take, child_skip = dfs(v, u)
            take += max(0, child_skip)
            skip += max(child_take, child_skip)
        return take, skip

    t, s = dfs(0, -1)
    return max(t, s)
`;

export const template = {
  category: 'Tree DP',
  pattern: 'Keep or skip each node',
  templateName: 'tree-keep-skip',
  title: 'Maximum subgraph score in a tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Subgraph rule', text: 'Change the keep rule to match the connectivity or size condition in the statement.' },
    { name: 'Root', text: 'Start the DFS from the root the statement defines.' },
  ],
  patterns: [
    { name: 'Two states', text: 'Each node has a kept and a skipped value, and the parent combines them.' },
    { name: 'Post-order', text: 'Children are finished before their parent uses their values.' },
  ],
};
