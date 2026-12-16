// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the union-find merge over time: robots that meet join a group, and groups are counted at the end.

const SIMILAR = [
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'merge connected items with union-find' },
  { number: 1319, title: 'Number of Operations to Make Network Connected', relation: 'similar_to', pattern: 'count groups after unions' },
];

const CODE = `def count_robot_groups(position, speed, distance):
    n = len(position)
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    order = sorted(range(n), key=lambda i: position[i])
    for a, b in zip(order, order[1:]):
        if position[b] - position[a] <= distance:
            parent[find(a)] = find(b)
    return len({find(i) for i in range(n)})
`;

export const template = {
  category: 'Union Find',
  pattern: 'Merge groups by reach',
  templateName: 'reach-union-find',
  title: 'Count robot groups',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Reach rule', text: 'Change the test that joins two robots.' },
    { name: 'Time', text: 'Add a time step when groups merge over time.' },
    { name: 'Count', text: 'Count only groups of a certain size when the task asks for it.' },
  ],
  patterns: [
    { name: 'Sorted neighbours', text: 'Sorting by position means only neighbours can join.' },
    { name: 'Union find', text: 'Merge groups with a parent array and path halving.' },
    { name: 'Count roots', text: 'Each distinct root is one group.' },
  ],
};
