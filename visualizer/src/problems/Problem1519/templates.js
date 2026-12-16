// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Bottom-up letter counts.
const CODE = "def count_same_label_subtree(n, edges, labels):\n    adj = [[] for _ in range(n)]\n    for a, b in edges:\n        adj[a].append(b)\n        adj[b].append(a)\n    parent = [-1] * n\n    seen = [False] * n\n    seen[0] = True\n    order = [0]\n    for current in order:\n        for other in adj[current]:\n            if not seen[other]:\n                seen[other] = True\n                parent[other] = current\n                order.append(other)\n    counts = [[0] * 26 for _ in range(n)]\n    answer = [0] * n\n    for current in reversed(order):\n        own = ord(labels[current]) - 97\n        counts[current][own] += 1\n        for other in adj[current]:\n            if parent[other] == current:\n                for letter in range(26):\n                    counts[current][letter] += counts[other][letter]\n        answer[current] = counts[current][own]\n    return answer\n";

export const template = {
  category: 'Tree',
  pattern: 'Bottom-up letter counts',
  templateName: 'number-of-nodes-in-the-sub-tree-with-the-same-label',
  title: 'Number of Nodes in the Sub-Tree With the Same Label',
  similarProblems: [
    { number: 508, title: 'Most Frequent Subtree Sum', relation: 'similar_to', pattern: 'combine values from children into each node' },
    { number: 1443, title: 'Minimum Time to Collect All Apples in a Tree', relation: 'general_pattern', pattern: 'post-order pass on an undirected tree rooted at zero' },
    { number: 543, title: 'Diameter of Binary Tree', relation: 'general_pattern', pattern: 'depth-first pass returning a summary from each subtree' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Count a different property', text: 'Replace the 26-letter array with any small count table, such as digit counts.' },
    { name: 'Deep trees', text: 'Process nodes in reverse order of a breadth-first order to avoid recursion.' },
    { name: 'Count strictly below', text: 'Subtract one from the answer to exclude the node itself.' },
  ],
  patterns: [
    { name: 'Root then parent', text: 'Run a search from node 0 to learn each node parent, since edges are undirected.' },
    { name: 'Merge children', text: 'A node count table is its own label plus the sum of its children tables.' },
    { name: 'Read own letter', text: 'The answer for a node is the count of its own letter in its table.' },
  ],
};
