// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template compares prefix sums on the left with suffix sums on the right to find the first balanced index.

const SIMILAR = [
  { number: 724, title: 'Find Pivot Index', relation: 'similar_to', pattern: 'compare the left sum with the right sum at each index' },
];

const CODE = `def smallest_balanced_index(nums):
    total = sum(nums)
    left = 0
    for i, x in enumerate(nums):
        right = total - left - x
        if left == right:
            return i
        left += x
    return -1
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Left equals right',
  templateName: 'pivot-prefix-balance',
  title: 'Find the smallest balanced index',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Balance rule', text: 'Change the comparison to the balance rule in the statement.' },
    { name: 'Excluded element', text: 'Decide whether the index itself is counted on either side.' },
  ],
  patterns: [
    { name: 'Running left sum', text: 'One total and one running sum give each side.' },
    { name: 'First match', text: 'The scan stops at the first index that balances.' },
  ],
};
