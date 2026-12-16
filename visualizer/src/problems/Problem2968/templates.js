// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted sliding window: for each window, the cost to raise it to the target is checked against the budget.

const SIMILAR = [
  { number: 1838, title: 'Frequency of the Most Frequent Element', relation: 'variation_of', pattern: 'sort, then slide a window while the raise cost stays within budget' },
];

const CODE = `def max_frequency_score(nums, k):
    nums = sorted(nums)
    prefix = [0]
    for v in nums:
        prefix.append(prefix[-1] + v)
    best = 0
    left = 0
    for right in range(len(nums)):
        target = nums[right]
        # cost to raise every value in the window to target
        while (right - left + 1) * target - (prefix[right + 1] - prefix[left]) > k:
            left += 1
        best = max(best, right - left + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Sorted window with a cost budget',
  templateName: 'sorted-window-cost-budget',
  title: 'Apply operations to maximize frequency score',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost model', text: 'Change the window cost formula to the rule in the question.' },
    { name: 'Score', text: 'Count distinct values or the window length depending on the score rule.' },
  ],
  patterns: [
    { name: 'Sorted window', text: 'Sorting makes the target the largest value in the window, so the cost is simple.' },
    { name: 'Prefix sums', text: 'Window sums come from prefix sums in constant time.' },
  ],
};
