// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree DP: compute the last marked node for each subtree and combine the results with the tree's depth order.

export const template = {
  category: 'Tree',
  pattern: 'Depth-based tree DP',
  templateName: 'tree-last-marked',
  title: 'Find the last marked nodes in tree',
  similarProblems: [
    { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'combine values from child subtrees' },
    { number: 110, title: 'Balanced Binary Tree', relation: 'similar_to', pattern: 'post-order computation on a tree' },
  ],
  code: `def last_marked(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)

    best = [0] * n
    def dfs(u, parent, depth):
        # record the deepest node reached in this subtree
        best[u] = depth
        for v in graph[u]:
            if v != parent:
                dfs(v, u, depth + 1)
                best[u] = max(best[u], best[v])
    dfs(0, -1, 0)
    return best
`,
  commonChanges: [
    { name: 'Mark rule', text: 'Change what is stored per subtree; the post-order combine stays the same.' },
  ],
  patterns: [
    { name: 'Post-order combine', text: 'Compute each child first, then combine into the parent.' },
  ],
};
