// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the window count with distinct-value limits: count windows where every value appears at most k times.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'window with counts of each value' },
  { number: 340, title: 'Longest Substring with At Most K Distinct Characters', relation: 'similar_to', pattern: 'shrink the window to meet a count limit' },
];

const CODE = `from collections import Counter

def count_k_unique_subarrays(nums, k):
    total = 0
    for i in range(len(nums)):
        counts = Counter()
        for j in range(i, len(nums)):
            counts[nums[j]] += 1
            if counts[nums[j]] > k:
                break
            total += 1
    return total
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Count windows under a value limit',
  templateName: 'window-count-limit',
  title: 'Valid k-unique subarrays I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Limit', text: 'Change the per-value limit k.' },
    { name: 'Distinct count', text: 'Limit the number of distinct values instead of repeats.' },
    { name: 'Two pointers', text: 'Use a shrinking window to count in one pass when the rule is monotone.' },
  ],
  patterns: [
    { name: 'Extend from each start', text: 'Each start counts the windows it can extend to.' },
    { name: 'Stop on violation', text: 'Stop extending as soon as a value passes the limit.' },
    { name: 'Count table', text: 'Counts show how often each value appears in the window.' },
  ],
};
