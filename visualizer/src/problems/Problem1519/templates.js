// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_same_label_subtree(n, edges, labels):\n    adj = [[] for _ in range(n)]\n    for a, b in edges:\n        adj[a].append(b)\n        adj[b].append(a)\n    parent = [-1] * n\n    seen = [False] * n\n    seen[0] = True\n    order = [0]\n    for current in order:\n        for other in adj[current]:\n            if not seen[other]:\n                seen[other] = True\n                parent[other] = current\n                order.append(other)\n    counts = [[0] * 26 for _ in range(n)]\n    answer = [0] * n\n    for current in reversed(order):\n        own = ord(labels[current]) - 97\n        counts[current][own] += 1\n        for other in adj[current]:\n            if parent[other] == current:\n                for letter in range(26):\n                    counts[current][letter] += counts[other][letter]\n        answer[current] = counts[current][own]\n    return answer\n";

export const template = {
  category: "Graph",
  pattern: "Graph + Tree",
  templateName: "number-of-nodes-in-the-sub-tree-with-the-same-label",
  title: "Number of Nodes in the Sub-Tree With the Same Label",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Root the tree and combine letter counts from the children bottom-up, reading each node\u2019s own label count." }],
};
