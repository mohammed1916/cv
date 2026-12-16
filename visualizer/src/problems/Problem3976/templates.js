// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the Kadane-style pair of arrays: best subarray ending at each index and starting at each index.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'variation_of', pattern: 'best running sum ending at each index' },
  { number: 918, title: 'Maximum Sum Circular Subarray', relation: 'similar_to', pattern: 'best sum that wraps around' },
];

const CODE = `def max_subarray_after_multiplier(nums, mul):
    n = len(nums)
    ending = [0] * n
    starting = [0] * n
    ending[0] = nums[0]
    for i in range(1, n):
        ending[i] = max(nums[i], ending[i - 1] + nums[i])
    starting[n - 1] = nums[n - 1]
    for i in range(n - 2, -1, -1):
        starting[i] = max(nums[i], starting[i + 1] + nums[i])
    best = max(ending)
    for i in range(n):
        best = max(best, ending[i] * mul, starting[i] * mul)
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Best subarray ending and starting here',
  templateName: 'kadane-two-sides',
  title: 'Maximum subarray sum after a multiplier',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Multiplier use', text: 'Apply the multiplier to a chosen segment, then combine the two sides.' },
    { name: 'Excluded end', text: 'Build the arrays that leave out one end when a proper subarray is required.' },
    { name: 'Minimum', text: 'Track minimums as well when the multiplier can be negative.' },
  ],
  patterns: [
    { name: 'Two sides', text: 'Prefix best and suffix best meet at each cut point.' },
    { name: 'Kadane step', text: 'Extend the previous best or start fresh at the current value.' },
    { name: 'Combine', text: 'Combine both sides at each index to get the answer.' },
  ],
};
