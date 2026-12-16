// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts orderings that keep the same BST: the root is fixed, and the left and right sides interleave.

const SIMILAR = [
  { number: 96, title: 'Unique Binary Search Trees', relation: 'similar_to', pattern: 'count tree shapes by splitting on the root' },
  { number: 77, title: 'Combinations', relation: 'similar_to', pattern: 'choose positions with binomial counting' },
];

const CODE = `def num_of_ways(nums):
    MOD = 10**9 + 7
    N = len(nums)
    C = [[0] * (N + 1) for _ in range(N + 1)]
    for i in range(N + 1):
        C[i][0] = 1
        for j in range(1, i + 1):
            C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD

    def count(values):
        if len(values) <= 2:
            return 1
        left = [x for x in values[1:] if x < values[0]]
        right = [x for x in values[1:] if x > values[0]]
        # interleave the two sides, keeping each side's own order
        return C[len(values) - 1][len(left)] * count(left) % MOD * count(right) % MOD

    return (count(nums) - 1) % MOD
`;

export const template = {
  category: 'Combinatorics',
  pattern: 'Root split and binomial interleave',
  templateName: 'bst-root-interleave',
  title: 'Count reorderings that keep the same tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Subtract one', text: 'The original order is always valid, so subtract it from the count.' },
    { name: 'Duplicate values', text: 'Duplicates need a different rule because equal values can be interleaved in more ways.' },
    { name: 'Modulus', text: 'Keep the binomial table and products under the modulus.' },
  ],
  patterns: [
    { name: 'Root fixes the split', text: 'The first element splits the rest into smaller and larger values.' },
    { name: 'Binomial interleave', text: 'Choose which positions the left side takes; the order inside each side is fixed.' },
    { name: 'Recurse on sides', text: 'Each side has the same structure, so the same count applies.' },
  ],
};
