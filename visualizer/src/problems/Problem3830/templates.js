// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a sliding window that allows at most one change, and tracks the longest valid window.

const SIMILAR = [
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'sliding window with a limit on the number of allowed changes' },
];

const CODE = `def longest_alternating_one_removal(nums):
    best = 0
    left = 0
    removed = 0
    for right in range(len(nums)):
        if right >= 2 and nums[right] == nums[right - 1]:
            removed += 1
        while removed > 1:
            if left + 1 <= right and nums[left + 1] == nums[left]:
                removed -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Window with one allowed break',
  templateName: 'one-break-window',
  title: 'Longest alternating subarray after removing at most one element',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Allowed removals', text: 'Change the removal budget to the number the statement allows.' },
    { name: 'Alternation test', text: 'Change the break test to the alternation rule in the statement.' },
  ],
  patterns: [
    { name: 'Budget window', text: 'The window grows while the number of breaks stays within budget.' },
    { name: 'Shrink on overflow', text: 'The left end moves to restore the budget.' },
  ],
};
