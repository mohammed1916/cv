// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: subtree inversion sums. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 337, title: "House Robber III", relation: "similar_to", pattern: "tree dynamic programming with a choice per node" },
  { number: 124, title: "Binary Tree Maximum Path Sum", relation: "similar_to", pattern: "tree results combined upward" },
];

const CODE = "def subtree_inversion_sum(edges, nums, k):\n    n = len(nums)\n    adj = [[] for _ in range(n)]\n    for a, b in edges:\n        adj[a].append(b)\n        adj[b].append(a)\n    parent = [-1] * n\n    order = [0]\n    seen = [False] * n\n    seen[0] = True\n    for v in order:\n        for w in adj[v]:\n            if not seen[w]:\n                seen[w] = True\n                parent[w] = v\n                order.append(w)\n    children = [[] for _ in range(n)]\n    for v in order[1:]:\n        children[parent[v]].append(v)\n    table = [None] * n\n    for v in reversed(order):\n        here = {}\n        for d in range(1, k + 1):\n            for p in (0, 1):\n                options = []\n                for c in (0, 1):\n                    if c == 1 and d != k:\n                        continue\n                    parity = p ^ c\n                    total = nums[v] if parity == 0 else -nums[v]\n                    child_d = 1 if c == 1 else min(k, d + 1)\n                    for ch in children[v]:\n                        total += table[ch][(child_d, parity)]\n                    options.append(total)\n                here[(d, p)] = max(options)\n        table[v] = here\n    return table[0][(k, 0)]\n";

export const template = {
  category: "Tree",
  pattern: "Subtree inversion sums",
  templateName: "subtree-inversion-sum",
  title: "Subtree Inversion Sum",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Inversion", text: "Inverting a node flips its subtree's values." },
    { name: "Sum", text: "The answer is the sum of the tree." },
    { name: "Choice", text: "Each node may be inverted or not." },
  ],
  patterns: [
    { name: "Post-order states", text: "Track the sum for inverted and not inverted states." },
    { name: "Pick the best", text: "Keep the better state at each node." },
  ],
};
