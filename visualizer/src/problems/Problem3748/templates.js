// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the length of the non-decreasing run ending at each index, and adds those lengths across a query.

const SIMILAR = [
  { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'run length that resets when the order breaks' },
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'best chain ending at each index' },
];

const CODE = `def count_stable_subarrays(nums):
    run = 0
    total = 0
    for i, x in enumerate(nums):
        if i > 0 and x >= nums[i - 1]:
            run += 1                     # the non-decreasing run keeps growing
        else:
            run = 1
        total += run                     # every subarray ending here is stable
    return total
`;

export const template = {
  category: 'Arrays',
  pattern: 'Running run length',
  templateName: 'run-length-sum',
  title: 'Count stable subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Run rule', text: 'Change the comparison for a strictly increasing run.' },
    { name: 'Range', text: 'Restart the run at each query boundary when queries cut the array.' },
  ],
  patterns: [
    { name: 'Run length adds', text: 'Each index adds the count of stable subarrays that end there.' },
    { name: 'Reset on break', text: 'A descent in order starts a new run at the current index.' },
  ],
};
