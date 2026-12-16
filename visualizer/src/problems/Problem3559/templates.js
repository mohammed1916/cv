// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def odd_path_ways(n, edges, queries):\n    MOD = 10 ** 9 + 7\n    adj = [[] for _ in range(n + 1)]\n    for a, b in edges:\n        adj[a].append(b)\n        adj[b].append(a)\n    parent = [0] * (n + 1)\n    depth = [0] * (n + 1)\n    seen = [False] * (n + 1)\n    seen[1] = True\n    order = [1]\n    for v in order:\n        for w in adj[v]:\n            if not seen[w]:\n                seen[w] = True\n                parent[w] = v\n                depth[w] = depth[v] + 1\n                order.append(w)\n    answers = []\n    for u, v in queries:\n        a, b = u, v\n        length = 0\n        while a != b:\n            if depth[a] < depth[b]:\n                a, b = b, a\n            a = parent[a]\n            length += 1\n        answers.append(0 if length == 0 else pow(2, length - 1, MOD))\n    return answers\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Math",
  templateName: "number-of-ways-to-assign-edge-weights-ii",
  title: "Number of Ways to Assign Edge Weights II",
  similarProblems: [
    { number: 3558, title: 'Number of Ways to Assign Edge Weights I', relation: 'similar_to', pattern: 'same rule from the root' },
    { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'similar_to', pattern: 'path through the LCA' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Even parity', text: 'For even parity, count 2^(L-1) as well; L = 0 gives 1.' },
    { name: 'Rooted queries', text: 'If paths start at the root, no LCA is needed.' },
    { name: 'Distance', text: 'Distance is depth[u] + depth[v] - 2 * depth[lca].' },
  ],
  patterns: [{ name: 'Core idea', text: "The parity of a path depends only on how many of its edges get weight 1, so a path of L edges has 2^(L-1) odd assignments." }],
};
