// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sliding window that tracks how many values repeat inside the window.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'grow right, shrink left when a repeat appears' },
  { number: 340, title: 'Longest Substring with At Most K Distinct Characters', relation: 'similar_to', pattern: 'window with a limit on a count of distinct values' },
];

const CODE = `from collections import Counter

def longest_semi_repeating(nums, k):
    counts = Counter()
    repeats = 0                          # values appearing more than once in the window
    left = 0
    best = 0
    for right, v in enumerate(nums):
        counts[v] += 1
        if counts[v] == 2:
            repeats += 1
        while repeats > k:               # too many repeated values: shrink from the left
            u = nums[left]
            if counts[u] == 2:
                repeats -= 1
            counts[u] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Window with a repeat budget',
  templateName: 'repeat-budget-window',
  title: 'Longest semi-repeating subarray',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Repeat rule', text: 'Change what counts as a repeat, such as three or more occurrences.' },
    { name: 'Budget', text: 'Change the limit k to match the allowed number of repeats.' },
  ],
  patterns: [
    { name: 'Grow then shrink', text: 'The right end always advances, and the left end moves only as needed.' },
    { name: 'Incremental count', text: 'The repeat count is updated when a value enters or leaves the window.' },
  ],
};
