// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts each vertex's degree from the edge list in one pass.

const SIMILAR = [
  { number: 1971, title: 'Find if Path Exists in Graph', relation: 'similar_to', pattern: 'build adjacency from the edge list before any graph query' },
];

const CODE = `from collections import Counter

def degrees(n, edges):
    deg = Counter()
    for a, b in edges:
        deg[a] += 1
        deg[b] += 1
    return [deg[v] for v in range(n)]
`;

export const template = {
  category: 'Graph',
  pattern: 'Degree from edge list',
  templateName: 'degree-count',
  title: 'Find the degree of each vertex',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Directed graph', text: 'Count out-degree and in-degree separately for directed edges.' },
    { name: 'Weights', text: 'Sum the weights instead of counting edges when the statement uses weights.' },
  ],
  patterns: [
    { name: 'Edge scan', text: 'Each edge adds one to both of its ends.' },
    { name: 'Default zero', text: 'Vertices with no edges keep degree zero.' },
  ],
};
