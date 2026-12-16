// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the base spanning tree weight, then test each edge by skipping it or forcing it in.

const SIMILAR = [
  { number: 1584, title: 'Min Cost to Connect All Points', relation: 'similar_to', pattern: 'minimum spanning tree with Kruskal or Prim' },
  { number: 684, title: 'Redundant Connection', relation: 'similar_to', pattern: 'union find detects a cycle' },
  { number: 1319, title: 'Number of Operations to Make Network Connected', relation: 'similar_to', pattern: 'union find counts components' },
];

const CODE = `base = mst_weight(n, edges)              # Kruskal with union find
for i in range(len(edges)):
    if mst_weight(n, edges, skip=i) > base:
        critical.append(i)                 # removing it raises the weight
    elif mst_weight(n, edges, force=i) == base:
        pseudo.append(i)                   # forcing it in keeps the weight
`;

export const template = {
  category: 'Graph',
  pattern: 'MST with edge tests',
  templateName: 'mst-edge-tests',
  title: 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Edge tests', text: 'Skip one edge for critical, force one edge for pseudo-critical.' },
    { name: 'Graph size', text: 'Small graphs allow one Kruskal run per edge; large ones need smarter checks.' },
    { name: 'Ties', text: 'Equal weights create several optimal trees, which is why pseudo-critical exists.' },
  ],
  patterns: [
    { name: 'Base weight first', text: 'Compute the optimal weight once and compare every test to it.' },
    { name: 'Union find', text: 'Kruskal uses a disjoint set so each edge is checked in near-constant time.' },
    { name: 'Disconnect test', text: 'An edge is critical when the best tree without it is heavier or impossible.' },
  ],
};
