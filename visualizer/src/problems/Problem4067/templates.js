// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sliding window with a restricted sum: grow the window while every pair sum stays allowed.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'window grown while a rule holds' },
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'two pointers over a sum rule' },
];

const CODE = `def longest_restricted_pair_sums(nums, banned):
    best = 0
    left = 0
    for right in range(len(nums)):
        while any(nums[i] + nums[right] in banned for i in range(left, right)):
            left += 1
        best = max(best, right - left + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Grow while pairs stay allowed',
  templateName: 'pair-restricted-window',
  title: 'Longest subarray with restricted pair sums',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Restriction', text: 'Change the banned sums or the pair rule.' },
    { name: 'Counts', text: 'Track counts of values in the window to test pairs quickly.' },
    { name: 'Output', text: 'Return the window when the task asks for it.' },
  ],
  patterns: [
    { name: 'Grow right', text: 'Extend the window to the right one value at a time.' },
    { name: 'Shrink left', text: 'Move the left end until the rule holds again.' },
    { name: 'Best length', text: 'Keep the longest valid window.' },
  ],
};
