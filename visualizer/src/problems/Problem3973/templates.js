// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: path counts to lca. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: "variation_of", pattern: "LCA by walking upward" },
  { number: 1650, title: "Lowest Common Ancestor of a Binary Tree III", relation: "similar_to", pattern: "climb parent pointers" },
];

const CODE = "MOD = 10 ** 9 + 7\n\n\ndef multiply(x, y):\n    return [[(x[i][0] * y[0][j] + x[i][1] * y[1][j]) % MOD for j in range(2)] for i in range(2)]\n\n\ndef count_ways(parent, gates, queries):\n    n = len(parent)\n    levels = max(1, (n - 1).bit_length())\n    children = [[] for _ in range(n)]\n    for node in range(1, n):\n        children[parent[node]].append(node)\n    depth = [0] * n\n    stack = [0]\n    while stack:\n        node = stack.pop()\n        for child in children[node]:\n            depth[child] = depth[node] + 1\n            stack.append(child)\n\n    up = [[-1] * n for _ in range(levels)]\n    table = [[None] * n for _ in range(levels)]\n    for node in range(1, n):\n        red, blue, white = gates[node]\n        up[0][node] = parent[node]\n        table[0][node] = [[blue, white], [white, red]]\n    for j in range(1, levels):\n        for node in range(n):\n            mid = up[j - 1][node]\n            if mid == -1 or up[j - 1][mid] == -1:\n                continue\n            up[j][node] = up[j - 1][mid]\n            table[j][node] = multiply(table[j - 1][node], table[j - 1][mid])\n\n    def lca(a, b):\n        if depth[a] < depth[b]:\n            a, b = b, a\n        gap = depth[a] - depth[b]\n        for j in range(levels):\n            if gap >> j & 1:\n                a = up[j][a]\n        if a == b:\n            return a\n        for j in reversed(range(levels)):\n            if up[j][a] != up[j][b]:\n                a, b = up[j][a], up[j][b]\n        return up[0][a]\n\n    def climb(node, card, steps):\n        ways = [0, 0]\n        ways[card] = 1\n        for j in range(levels):\n            if steps >> j & 1:\n                jump = table[j][node]\n                ways = [ways[0] * jump[0][0] + ways[1] * jump[1][0], ways[0] * jump[0][1] + ways[1] * jump[1][1]]\n                node = up[j][node]\n        return (ways[0] + ways[1]) % MOD\n\n    answer = 0\n    for a, card_a, b, card_b in queries:\n        top = lca(a, b)\n        alice = climb(a, card_a, depth[a] - depth[top])\n        bob = climb(b, card_b, depth[b] - depth[top])\n        answer ^= alice * bob % MOD\n    return answer\n";

export const template = {
  category: "Tree",
  pattern: "Path counts to LCA",
  templateName: "path-counts-lca",
  title: "Distinct Gate Paths to LCA",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Gate", text: "Paths pass through gates." },
    { name: "Distinct", text: "Count distinct paths to the LCA." },
    { name: "LCA", text: "Paths end at the lowest common ancestor." },
  ],
  patterns: [
    { name: "Find the LCA", text: "Locate the lowest common ancestor." },
    { name: "Count paths", text: "Count distinct routes from each gate." },
  ],
};
