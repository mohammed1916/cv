// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sliding window that keeps the longest valid range while a budget of changes is spent.

const SIMILAR = [
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'grow the right end and shrink the left end while the window stays valid' },
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'a window that may spend a fixed budget of flips' },
];

const CODE = `def count_nondecreasing_windows(nums, k):
    total = 0
    left = 0
    cost = 0                               # cost to make the window non-decreasing
    for right in range(len(nums)):
        if right > 0 and nums[right] < nums[right - 1]:
            cost += nums[right - 1] - nums[right]
        while cost > k:
            # drop the left end and recompute the cost of the remaining window
            left += 1
            cost = window_cost(nums, left, right)
        total += right - left + 1
    return total
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Window with a spend budget',
  templateName: 'budgeted-sliding-window',
  title: 'Count windows that fit a cost budget',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Budget', text: 'Change k or the cost of a step to match the required operation count.' },
    { name: 'Shape rule', text: 'Change the comparison to require a different order inside the window.' },
    { name: 'Counting', text: 'Each right end adds every valid start, so the count is right minus left plus one.' },
  ],
  patterns: [
    { name: 'Monotone window', text: 'If a window fits, every shorter window inside it fits too.' },
    { name: 'Shrink on overflow', text: 'Only move the left end while the budget is exceeded.' },
  ],
};
