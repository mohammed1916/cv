// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sorted sliding window: keep the largest set whose spread fits the limit.

const SIMILAR = [
  { number: 1438, title: 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit', relation: 'similar_to', pattern: 'two-pointer window with a spread limit' },
  { number: 1838, title: 'Frequency of the Most Frequent Element', relation: 'similar_to', pattern: 'sort, then slide a window while the cost stays within budget' },
];

const CODE = `def min_removals_to_balance(nums, k):
    nums = sorted(nums)
    best_kept = 0
    left = 0
    for right in range(len(nums)):
        while nums[right] - nums[left] > k:   # shrink until the window is balanced
            left += 1
        best_kept = max(best_kept, right - left + 1)
    return len(nums) - best_kept
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Sorted window with a spread limit',
  templateName: 'sorted-spread-window',
  title: 'Minimum removals to balance array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Spread rule', text: 'Change the limit test when balance means a ratio or another bound.' },
    { name: 'Removal cost', text: 'Use a cost sum in the window when removals have different costs.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'Sorting makes the spread of any window the difference of its ends.' },
    { name: 'Keep the largest kept set', text: 'Removals are the complement of the biggest valid window.' },
  ],
};
