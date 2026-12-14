// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "from collections import Counter, deque\n\ndef tree_path(adj, start, goal):\n    parent = {start: None}\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        for nxt in adj[node]:\n            if nxt not in parent:\n                parent[nxt] = node\n                queue.append(nxt)\n    path = []\n    node = goal\n    while node is not None:\n        path.append(node)\n        node = parent[node]\n    return path[::-1]\n\ndef path_palindrome_queries(n, edges, s, queries):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    chars = list(s)\n    answers = []\n    for query in queries:\n        kind, a, b = query.split()\n        if kind == 'update':\n            chars[int(a)] = b\n            continue\n        path = tree_path(adj, int(a), int(b))\n        counts = Counter(chars[node] for node in path)\n        odd = sum(count % 2 for count in counts.values())\n        answers.append(odd <= 1)\n    return answers\n";

export const template = {
  category: "Tree",
  pattern: "Tree + Hash Table",
  templateName: "palindromic-path-queries-in-a-tree",
  title: "Palindromic Path Queries in a Tree",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Walks the tree path between two nodes while tracking letter parity counts, and applies single-letter updates between queries." }],
};
