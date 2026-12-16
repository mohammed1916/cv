// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: minimise the largest component. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1135, title: "Connecting Cities With Minimum Cost", relation: "similar_to", pattern: "union find on edges" },
  { number: 1319, title: "Number of Operations to Make Network Connected", relation: "similar_to", pattern: "components by union find" },
];

const CODE = "def min_cost(n, edges, k):\n    parent = list(range(n))\n    size = [1] * n\n    def find(node):\n        while parent[node] != node:\n            parent[node] = parent[parent[node]]\n            node = parent[node]\n        return node\n    components = n\n    if components <= k:\n        return 0\n    for u, v, w in sorted(edges, key=lambda edge: edge[2]):\n        a, b = find(u), find(v)\n        if a == b:\n            continue\n        if size[a] < size[b]:\n            a, b = b, a\n        parent[b] = a\n        size[a] += size[b]\n        components -= 1\n        if components <= k:\n            return w\n    return 0\n";

export const template = {
  category: "Graph",
  pattern: "Minimise the largest component",
  templateName: "minimise-largest-component",
  title: "Minimize Maximum Component Cost",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Components", text: "Removing edges splits the graph." },
    { name: "Cost", text: "Each component has a cost." },
    { name: "Maximum", text: "The answer is the largest component cost." },
  ],
  patterns: [
    { name: "Sort edges", text: "Process edges in order of weight." },
    { name: "Union find", text: "Track component sizes with union find." },
  ],
};
