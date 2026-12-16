// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the values and checks each neighbouring pair, since the minimum difference lies between neighbours.

const SIMILAR = [
  { number: 532, title: 'K-diff Pairs in an Array', relation: 'similar_to', pattern: 'sort, then compare neighbours to find the closest values' },
];

const CODE = `def min_abs_difference_two_values(nums, k):
    nums = sorted(nums)
    best = float("inf")
    for i in range(len(nums) - 1):
        best = min(best, nums[i + 1] - nums[i])
    return best
`;

export const template = {
  category: 'Sorting',
  pattern: 'Closest neighbours after sort',
  templateName: 'sorted-neighbour-min',
  title: 'Minimum absolute difference between two values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair rule', text: 'Change the pair rule to the constraint on the two values in the statement, such as index gap.' },
    { name: 'Index gap', text: 'If the two values need an index gap, use a sorted index list instead.' },
  ],
  patterns: [
    { name: 'Sorted neighbours', text: 'The closest pair is always adjacent in sorted order.' },
    { name: 'One pass', text: 'A single scan over neighbours gives the answer.' },
  ],
};
