// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template measures the non-decreasing run ending before each position and the run starting after it, then joins them across one replaced element.

const SIMILAR = [
  { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'length of a run that keeps growing' },
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'best chain ending at each index' },
];

const CODE = `def longest_after_one_replacement(nums):
    n = len(nums)
    if n == 1:
        return 1
    left = [1] * n                       # run ending at i
    right = [1] * n                      # run starting at i
    for i in range(1, n):
        if nums[i] >= nums[i - 1]:
            left[i] = left[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if nums[i] <= nums[i + 1]:
            right[i] = right[i + 1] + 1
    best = max(left)
    for i in range(n):                   # replace nums[i]
        if i > 0 and i < n - 1 and nums[i + 1] >= nums[i - 1]:
            best = max(best, left[i - 1] + right[i + 1] + 1)
    return best
`;

export const template = {
  category: 'Arrays',
  pattern: 'Runs joined across one change',
  templateName: 'run-join-one-change',
  title: 'Longest non-decreasing subarray after replacing at most one element',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Flip the comparison for a non-increasing run.' },
    { name: 'Changes allowed', text: 'Allow more replacements only with a state for each count used.' },
  ],
  patterns: [
    { name: 'Two run arrays', text: 'Each position knows the run ending before it and the run starting after it.' },
    { name: 'Join across the gap', text: 'Replacing one value can link the left run with the right run.' },
  ],
};
