// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses union-find over the points and counts the component sizes that one added point can join.

const SIMILAR = [
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'connected components found by a traversal or union-find' },
];

const CODE = `def max_points_one_addition(points):
    parent = list(range(len(points)))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a, b):
        parent[find(a)] = find(b)

    for i in range(len(points)):
        for j in range(i + 1, len(points)):
            if points[i][0] == points[j][0] or points[i][1] == points[j][1]:
                union(i, j)
    sizes = {}
    for i in range(len(points)):
        r = find(i)
        sizes[r] = sizes.get(r, 0) + 1
    return max(sizes.values(), default=0)
`;

export const template = {
  category: 'Union Find',
  pattern: 'Components that one point can join',
  templateName: 'union-find-components',
  title: 'Maximum points activated with one addition',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Link rule', text: 'Change the link test to the adjacency in the statement.' },
    { name: 'Added point', text: 'Compare the sizes of components that one added point can join.' },
  ],
  patterns: [
    { name: 'Components', text: 'Points linked by the rule form components that act as one unit.' },
    { name: 'Size table', text: 'The component sizes answer the best addition.' },
  ],
};
