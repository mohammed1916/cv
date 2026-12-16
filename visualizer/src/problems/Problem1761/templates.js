// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Triangle enumeration.
const CODE = "def min_trio_degree(n, edges):\n    adj = [[False] * (n + 1) for _ in range(n + 1)]\n    deg = [0] * (n + 1)\n    for a, b in edges:\n        adj[a][b] = True\n        adj[b][a] = True\n        deg[a] += 1\n        deg[b] += 1\n    best = None\n    for a in range(1, n + 1):\n        for b in range(a + 1, n + 1):\n            for c in range(b + 1, n + 1):\n                if adj[a][b] and adj[b][c] and adj[a][c]:\n                    degree = deg[a] + deg[b] + deg[c] - 6\n                    if best is None or degree < best:\n                        best = degree\n    return -1 if best is None else best\n";

export const template = {
  category: 'Graph',
  pattern: 'Triangle enumeration',
  templateName: 'triangle-enumeration',
  title: 'Minimum Degree of a Connected Trio in a Graph',
  similarProblems: [
    { number: 1615, title: 'Maximal Network Rank', relation: 'similar_to', pattern: 'degrees of nodes and a correction for a shared edge' },
    { number: 1782, title: 'Count Pairs Of Nodes', relation: 'general_pattern', pattern: 'degree sums with a correction for shared edges' },
  ],
  code: CODE,
  commonChanges: [
    { name: "Three nodes", text: "A trio is three nodes that are all pairwise connected." },
    { name: "Outside edges", text: "Degree counts only edges that leave the trio." },
    { name: "No trio", text: "If no trio exists, the answer is -1." },
  ],
  patterns: [
    { name: "Adjacency matrix", text: "Check any pair of nodes in constant time." },
    { name: "Subtract inside edges", text: "Each trio's inside edges are removed from the degree sum." },
  ],
};
