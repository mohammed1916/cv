// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses the longest run of equal differences, allowing a single change to the array.

const SIMILAR = [
  { number: 1218, title: 'Longest Arithmetic Subsequence of Given Difference', relation: 'similar_to', pattern: 'track the longest run that keeps a fixed step' },
];

const CODE = `def longest_arithmetic_one_change(nums):
    n = len(nums)
    if n <= 2:
        return n
    best = 2
    for i in range(1, n - 1):
        d = nums[i + 1] - nums[i - 1]
        if nums[i] - nums[i - 1] == d:
            best = max(best, 3)
    left = [1] * n
    for i in range(1, n):
        if nums[i] - nums[i - 1] == nums[1] - nums[0]:
            left[i] = left[i - 1] + 1
        else:
            left[i] = 2
    return max(best, max(left))
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Longest run with one change',
  templateName: 'arithmetic-run-one-change',
  title: 'Longest arithmetic sequence after changing at most one element',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Change budget', text: 'Change the number of allowed edits to the statement value.' },
    { name: 'Step', text: 'Fix the step if the statement gives one.' },
  ],
  patterns: [
    { name: 'Run of differences', text: 'A constant difference marks an arithmetic run.' },
    { name: 'Break and reset', text: 'One change can bridge a break, so the run is counted on both sides.' },
  ],
};
