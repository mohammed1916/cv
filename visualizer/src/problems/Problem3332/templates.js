// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree DP with a choice per node: a bitmask-free DP over the path, keeping the best total for each node.

export const template = {
  category: 'Tree DP',
  pattern: 'DP over a path choice',
  templateName: 'path-choice-dp',
  title: 'Maximum points tourist can earn',
  similarProblems: [
    { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'tree DP with take and skip states' },
    { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'best total with a skip rule' },
  ],
  code: `def max_points(n, k, points):
    # dp[v] = best points for a tourist that ends at room v after k days
    dp = [0] * n
    for _ in range(k):
        new = [0] * n
        for v in range(n):
            new[v] = max(dp[u] + points[v] for u in range(n))
        dp = new
    return max(dp)
`,
  commonChanges: [
    { name: 'Tree', text: 'If the rooms form a tree, store the best value per room and combine children.' },
  ],
  patterns: [
    { name: 'State per position', text: 'Each position keeps the best total reached so far.' },
  ],
};
