// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the root-path count: for a path query, the path weights reduce to counts per weight on the two root paths.

const SIMILAR = [
  { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'similar_to', pattern: 'the path between two nodes passes through their lowest common ancestor' },
  { number: 1483, title: 'Kth Ancestor of a Tree Node', relation: 'similar_to', pattern: 'binary lifting to jump up a rooted tree' },
];

const CODE = `def path_counts(adj, root):
    # precompute, for each node, the count of each edge weight from the root
    parent = {root: None}
    counts = {root: [0] * 27}
    order = [root]
    for u in order:
        for v, w in adj[u]:
            if v not in parent:
                parent[v] = u
                counts[v] = counts[u][:]
                counts[v][w] += 1
                order.append(v)
    return parent, counts
`;

export const template = {
  category: 'Trees',
  pattern: 'Root prefix counts per weight',
  templateName: 'root-prefix-weight-counts',
  title: 'Edge weights on a path between two nodes of a tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query', text: 'Use the two root counts and their common ancestor to answer a path query.' },
    { name: 'Weight range', text: 'Change the size of the count array to match the weight range.' },
    { name: 'Large trees', text: 'Use binary lifting to find the common ancestor quickly.' },
  ],
  patterns: [
    { name: 'Root prefix', text: 'Each node stores the counts on its path from the root.' },
    { name: 'Path is two root paths', text: 'A path between two nodes is the two root paths minus the shared part.' },
    { name: 'Copy on descent', text: 'A child starts from its parent counts and adds its own edge.' },
  ],
};
