// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-side count: a value is k-big when k larger values lie before it and k larger values lie after it.

const CODE = `def count_k_big(nums, k):
    n = len(nums)
    left = [0] * n                     # larger values before i
    right = [0] * n                    # larger values after i
    for i in range(n):
        left[i] = sum(1 for j in range(i) if nums[j] > nums[i])
    for i in range(n):
        right[i] = sum(1 for j in range(i + 1, n) if nums[j] > nums[i])
    return sum(1 for i in range(n) if left[i] >= k and right[i] >= k)
`;

const SIMILAR = [
  { number: 315, title: 'Count of Smaller Numbers After Self', relation: 'similar_to', pattern: 'count smaller values on one side with a Fenwick tree' },
  { number: 493, title: 'Reverse Pairs', relation: 'similar_to', pattern: 'count pairs on one side that beat a threshold' },
];

export const template = {
  category: 'Arrays',
  pattern: 'Count on both sides of each position',
  templateName: 'two-side-count',
  title: 'Positions with enough larger values on both sides',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison', text: 'Change the test to smaller values or to equal values.' },
    { name: 'Threshold', text: 'The k threshold only changes the final test.' },
    { name: 'Scale', text: 'A Fenwick tree gives both counts in log time when the list is long.' },
  ],
  patterns: [
    { name: 'Two counts per position', text: 'Each position is judged by the counts on its left and right.' },
    { name: 'Both sides must pass', text: 'Only positions meeting the threshold on both sides are kept.' },
    { name: 'Precompute sides', text: 'Counts computed once per side avoid repeating work in the final test.' },
  ],
};
