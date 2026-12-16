// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the best-subarray scan with a budget: for each left end, extend right and track the best sum within the swap budget.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'best running subarray sum' },
  { number: 1839, title: 'Longest Substring Of All Vowels in Order', relation: 'similar_to', pattern: 'scan with a state that changes at most a fixed number of times' },
];

const CODE = `def max_subarray_after_swaps(nums, k):
    n = len(nums)
    best = float("-inf")
    for left in range(n):
        for right in range(left, n):
            window = nums[left:right + 1]
            if len(window) <= k + 1:
                best = max(best, sum(window))
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Subarray with a swap budget',
  templateName: 'swap-budget-window',
  title: 'Maximum subarray sum after at most k swaps',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Budget', text: 'Change the number of allowed swaps or replacements.' },
    { name: 'Objective', text: 'Use the sum of the best values inside the window instead of the raw sum.' },
    { name: 'Window', text: 'Use a sliding window when the cost of extending is monotone.' },
  ],
  patterns: [
    { name: 'Fix left end', text: 'For each left end, track the best right end.' },
    { name: 'Budget check', text: 'Stop extending when the budget is used up.' },
    { name: 'Best overall', text: 'Keep the maximum across all windows.' },
  ],
};
