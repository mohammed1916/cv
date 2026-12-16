// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the inversion count with a Fenwick tree: count pairs where a larger value comes before a smaller one.

const SIMILAR = [
  { number: 315, title: 'Count of Smaller Numbers After Self', relation: 'similar_to', pattern: 'Fenwick tree over ranks for running counts' },
];

const CODE = `def count_inversions(nums):
    ranks = {v: i + 1 for i, v in enumerate(sorted(set(nums)))}
    size = len(ranks)
    tree = [0] * (size + 1)
    total = 0
    for seen, v in enumerate(nums):
        i = ranks[v]
        # count earlier values strictly greater than v
        s, j = 0, i
        while j > 0:
            s += tree[j]
            j -= j & -j
        total += seen - s
        while i <= size:
            tree[i] += 1
            i += i & -i
    return total
`;

export const template = {
  category: 'Data Structures',
  pattern: 'Fenwick count of greater values',
  templateName: 'fenwick-inversion-count',
  title: 'Count the number of inversions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'Restrict the count to a range of indices when the statement limits pairs.' },
    { name: 'Equal values', text: 'Change the rank test when equal values should or should not count.' },
  ],
  patterns: [
    { name: 'Rank compression', text: 'Map values to ranks so the tree stays small.' },
    { name: 'Query before insert', text: 'Count only the earlier values before adding the current one.' },
  ],
};
