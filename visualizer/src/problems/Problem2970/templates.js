// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the strictly increasing check: count subarrays whose removal leaves a strictly increasing array.

const SIMILAR = [
  { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'scan for runs of strictly increasing values' },
];

const CODE = `def incremovable_subarrays(nums):
    def increasing(arr):
        return all(arr[i] < arr[i + 1] for i in range(len(arr) - 1))
    n = len(nums)
    count = 0
    for i in range(n):
        for j in range(i, n):
            rest = nums[:i] + nums[j + 1:]     # remove the subarray nums[i..j]
            if increasing(rest):
                count += 1
    return count
`;

export const template = {
  category: 'Subarrays',
  pattern: 'Remove a block and test the rest',
  templateName: 'remove-block-check',
  title: 'Count the number of incremovable subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Strictness', text: 'Use <= in the check when equal neighbours are allowed.' },
    { name: 'Faster check', text: 'Precompute the increasing prefix and suffix lengths to avoid rebuilding each array.' },
  ],
  patterns: [
    { name: 'Remove then check', text: 'Each candidate removes a contiguous block, then the rest is tested.' },
    { name: 'Brute first', text: 'Start with the direct check so the rule is clear before optimising.' },
  ],
};
