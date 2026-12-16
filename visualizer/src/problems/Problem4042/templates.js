// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the window count with distinct-value limits: count windows where every value appears at most k times.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'window with counts of each value' },
  { number: 340, title: 'Longest Substring with At Most K Distinct Characters', relation: 'similar_to', pattern: 'shrink the window to meet a count limit' },
];

const CODE = `from collections import Counter

def count_k_unique_subarrays(nums, k):
    total = 0
    left = 0
    counts = Counter()
    for right, x in enumerate(nums):
        counts[x] += 1
        while counts[x] > k:
            counts[nums[left]] -= 1
            left += 1
        total += right - left + 1
    return total
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Count windows with a shrink step',
  templateName: 'window-count-shrink',
  title: 'Valid k-unique subarrays II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Limit', text: 'Change the per-value limit k.' },
    { name: 'Distinct count', text: 'Limit the number of distinct values instead of repeats.' },
    { name: 'Bounds', text: 'Count only windows that fit a length range.' },
  ],
  patterns: [
    { name: 'Right end counts', text: 'Each right end adds all valid windows that end there.' },
    { name: 'Shrink on violation', text: 'Move the left end until the limit holds again.' },
    { name: 'Two pointers', text: 'Both ends move forward once, so the pass is linear.' },
  ],
};
