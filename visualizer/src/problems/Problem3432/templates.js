// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix-sum scan that counts split points by the parity of the difference.

const SIMILAR = [
  { number: 724, title: 'Find Pivot Index', relation: 'similar_to', pattern: 'track the left sum and compare it with the right sum at each split' },
  { number: 1480, title: 'Running Sum of 1d Array', relation: 'similar_to', pattern: 'prefix sums built in one pass' },
];

const CODE = `def count_even_difference_splits(nums):
    total = sum(nums)
    left = 0
    count = 0
    for i in range(len(nums) - 1):
        left += nums[i]
        right = total - left
        if (left - right) % 2 == 0:
            count += 1
    return count
`;

export const template = {
  category: 'Prefix Sum',
  pattern: 'Split scan with running totals',
  templateName: 'prefix-split-scan',
  title: 'Count splits with an even sum difference',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Parity rule', text: 'Change the modulus test to match a different divisibility rule.' },
    { name: 'Split count', text: 'Change the loop bound when a split must leave at least a fixed size on each side.' },
    { name: 'Total', text: 'Compute the total once; the right sum is always the total minus the left sum.' },
  ],
  patterns: [
    { name: 'Running total', text: 'One pass keeps the left sum, so each split costs constant time.' },
    { name: 'Difference by parity', text: 'Only the parity of the difference matters, which the total gives directly.' },
  ],
};
