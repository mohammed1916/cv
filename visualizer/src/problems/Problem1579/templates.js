// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def max_removable(n, edges):\n    pa = list(range(n + 1))\n    pb = list(range(n + 1))\n\n    def find(p, x):\n        while p[x] != x:\n            x = p[x]\n        return x\n\n    def unite(p, u, v):\n        ru, rv = find(p, u), find(p, v)\n        if ru == rv:\n            return False\n        p[ru] = rv\n        return True\n\n    groups_a = groups_b = n\n    kept = 0\n    for t, u, v in sorted(edges, key=lambda e: -e[0]):\n        if t == 3:\n            a = unite(pa, u, v)\n            b = unite(pb, u, v)\n            if a:\n                groups_a -= 1\n            if b:\n                groups_b -= 1\n            if a or b:\n                kept += 1\n        elif t == 1:\n            if unite(pa, u, v):\n                groups_a -= 1\n                kept += 1\n        else:\n            if unite(pb, u, v):\n                groups_b -= 1\n                kept += 1\n    if groups_a == 1 and groups_b == 1:\n        return len(edges) - kept\n    return -1\n";

export const template = {
  category: "Graph",
  pattern: "Graph + Greedy",
  templateName: "remove-max-number-of-edges-to-keep-graph-fully-traversable",
  title: "Remove Max Number of Edges to Keep Graph Fully Traversable",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Keep the shared edges first, then add private edges only where they join two groups for Alice or for Bob." }],
};
