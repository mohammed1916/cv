// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the union-find method: join endpoints whose roots differ, and reject an edge whose endpoints already share a root.

const SIMILAR = [
  { number: 323, title: 'Number of Connected Components in an Undirected Graph', relation: 'variation_of', pattern: 'the same union-find merges, but the answer is the count of components left instead of a yes or no' },
  { number: 684, title: 'Redundant Connection', relation: 'similar_to', pattern: 'union-find detects the first edge whose endpoints are already connected' },
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'union the connected cities and count the groups that remain' },
];

const CODE = `def valid_tree(n, edges):
    if len(edges) != n - 1:
        return False
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        parent[ra] = rb
    return True
`;

export const template = {
  category: 'Graph',
  pattern: 'Union-find with a cycle check',
  templateName: 'union-find-tree-check',
  title: 'Graph valid tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Output form', text: 'Return a count of components, the redundant edge, or a boolean; the merge loop stays the same and only the final answer changes.' },
    { name: 'Edge rule', text: 'When a directed or weighted edge is allowed, the cycle test may change, so check the rule before reusing the equal-root rejection.' },
    { name: 'Size check', text: 'The edge-count test only applies to trees; when the graph may be disconnected or have extra edges, drop it and count components instead.' },
  ],
  patterns: [
    { name: 'Roots name groups', text: 'Two nodes are connected exactly when their roots match, so one root comparison answers each edge.' },
    { name: 'Reject on the first repeat', text: 'The first edge whose endpoints already share a root closes a cycle, so the check can stop there.' },
    { name: 'Count to confirm', text: 'A connected graph without cycles on n nodes has exactly n minus 1 edges, so the count and the merge test together prove a tree.' },
  ],
};
