// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks the degree sum, then tests the top-k degree prefixes with the Erdos-Gallai style bound.

const SIMILAR = [
  { number: 261, title: 'Graph Valid Tree', relation: 'similar_to', pattern: 'check structure of a graph from its edges' },
  { number: 684, title: 'Redundant Connection', relation: 'similar_to', pattern: 'build the graph and test the edges it implies' },
];

const CODE = `def is_simple_graph(degrees):
    if sum(degrees) % 2:
        return False                     # the degree sum must be even
    d = sorted(degrees, reverse=True)
    n = len(d)
    for k in range(1, n + 1):            # test each top-k group
        left = sum(d[:k])
        right = k * (k - 1) + sum(min(x, k) for x in d[k:])
        if left > right:
            return False
    return True
`;

export const template = {
  category: 'Graph Theory',
  pattern: 'Degree sequence feasibility',
  templateName: 'degree-sequence-check',
  title: 'Determine if a simple graph exists',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Multi-edges', text: 'Drop the bound check when repeated edges are allowed.' },
    { name: 'Self loops', text: 'Change the bound when a vertex may connect to itself.' },
  ],
  patterns: [
    { name: 'Parity first', text: 'An odd degree sum cannot be realized by edges, so it is rejected at once.' },
    { name: 'Top-k bound', text: 'The largest degrees must be covered by the others, which a prefix test checks.' },
  ],
};
