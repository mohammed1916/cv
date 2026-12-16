// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: interaction cost in groups. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 310, title: "Minimum Height Trees", relation: "similar_to", pattern: "tree centres and distances" },
  { number: 834, title: "Sum of Distances in Tree", relation: "similar_to", pattern: "subtree sums of distances" },
];

const CODE = "from collections import defaultdict\n\ndef interaction_cost(groups, edges):\n    n = len(groups)\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    total = defaultdict(int)\n    for g in groups:\n        total[g] += 1\n    parent = [-1] * n\n    seen = [False] * n\n    seen[0] = True\n    order = []\n    stack = [0]\n    while stack:\n        v = stack.pop()\n        order.append(v)\n        for w in adj[v]:\n            if not seen[w]:\n                seen[w] = True\n                parent[w] = v\n                stack.append(w)\n    sub = [defaultdict(int) for _ in range(n)]\n    answer = 0\n    for v in reversed(order):\n        sub[v][groups[v]] += 1\n        if parent[v] >= 0:\n            for g, a in sub[v].items():\n                answer += a * (total[g] - a)\n            for g, a in sub[v].items():\n                sub[parent[v]][g] += a\n    return answer\n";

export const template = {
  category: "Tree",
  pattern: "Interaction cost in groups",
  templateName: "interaction-cost-groups",
  title: "Total Sum of Interaction Cost in Tree Groups II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Group", text: "Nodes form groups." },
    { name: "Interaction", text: "Cost sums over pairs in a group." },
    { name: "Total", text: "The answer sums costs over all groups." },
  ],
  patterns: [
    { name: "Subtree sums", text: "Track counts and distances in each subtree." },
    { name: "Rerooting", text: "Move the root to reuse sums." },
  ],
};
