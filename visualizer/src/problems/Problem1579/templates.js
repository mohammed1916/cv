// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Union-find with shared edges first.
const CODE = "def max_removable(n, edges):\n    pa = list(range(n + 1))\n    pb = list(range(n + 1))\n\n    def find(p, x):\n        while p[x] != x:\n            x = p[x]\n        return x\n\n    def unite(p, u, v):\n        ru, rv = find(p, u), find(p, v)\n        if ru == rv:\n            return False\n        p[ru] = rv\n        return True\n\n    groups_a = groups_b = n\n    kept = 0\n    for t, u, v in sorted(edges, key=lambda e: -e[0]):\n        if t == 3:\n            a = unite(pa, u, v)\n            b = unite(pb, u, v)\n            if a:\n                groups_a -= 1\n            if b:\n                groups_b -= 1\n            if a or b:\n                kept += 1\n        elif t == 1:\n            if unite(pa, u, v):\n                groups_a -= 1\n                kept += 1\n        else:\n            if unite(pb, u, v):\n                groups_b -= 1\n                kept += 1\n    if groups_a == 1 and groups_b == 1:\n        return len(edges) - kept\n    return -1\n";

export const template = {
  category: 'Graph',
  pattern: 'Union-find with shared edges first',
  templateName: 'remove-max-number-of-edges-to-keep-graph-fully-traversable',
  title: 'Remove Max Number of Edges to Keep Graph Fully Traversable',
  similarProblems: [
    { number: 1319, title: 'Number of Operations to Make Network Connected', relation: 'similar_to', pattern: 'count extra edges that do not join two groups' },
    { number: 684, title: 'Redundant Connection', relation: 'general_pattern', pattern: 'an edge inside one set is redundant' },
    { number: 1584, title: 'Min Cost to Connect All Points', relation: 'general_pattern', pattern: 'union-find over a graph to reach full connection' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'One traveller', text: 'Drop one union-find and keep a single spanning tree, which gives the usual edge removal.' },
    { name: 'Weighted edges', text: 'Sort by weight inside each type to keep the cheapest tree.' },
    { name: 'Three travellers', text: 'Add a type for each pair of travellers and a union-find for each.' },
  ],
  patterns: [
    { name: 'Shared edges first', text: 'Shared edges help both people, so use them before private ones.' },
    { name: 'Join only if it merges', text: 'An edge is kept only when it joins two groups for someone.' },
    { name: 'Both fully joined', text: 'At the end, both union-finds must be a single group, or the answer is -1.' },
  ],
};
