// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a union-find over sorted values, linking neighbours whose gap is within the limit.

const SIMILAR = [
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'union-find over connected pieces' },
  { number: 684, title: 'Redundant Connection', relation: 'similar_to', pattern: 'union-find to test whether two nodes are connected' },
];

const CODE = `def path_exists(values, max_diff, queries):
    order = sorted(range(len(values)), key=lambda i: values[i])
    label = [0] * len(values)
    group = 0
    for k in range(len(order)):
        if k > 0 and values[order[k]] - values[order[k - 1]] > max_diff:
            group += 1
        label[order[k]] = group
    return [label[u] == label[v] for u, v in queries]
`;

export const template = {
  category: 'Graph',
  pattern: 'Sorted runs as connected groups',
  templateName: 'sorted-run-labels',
  title: 'Connected groups from sorted values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Edge rule', text: 'Change the gap test when edges connect values differently.' },
    { name: 'Distance', text: 'Report the number of steps instead of yes or no when the query asks for it.' },
    { name: 'Input', text: 'Use union-find when the edges are not a simple sorted run.' },
  ],
  patterns: [
    { name: 'Sorted neighbours', text: 'Only neighbours in sorted order can share an edge here.' },
    { name: 'Label groups', text: 'Each run gets a label, and queries compare labels.' },
  ],
};
