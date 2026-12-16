// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sliding window with a counted limit: grow the window right and shrink from the left until the limit holds.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'window with counts and a shrink step' },
  { number: 340, title: 'Longest Substring with At Most K Distinct Characters', relation: 'variation_of', pattern: 'at most k distinct values in a window' },
];

const CODE = `from collections import Counter

def longest_at_most_k_distinct_primes(nums, k, primes_of):
    best = 0
    left = 0
    counts = Counter()
    for right, x in enumerate(nums):
        for p in primes_of(x):
            counts[p] += 1
        while len(counts) > k:
            for p in primes_of(nums[left]):
                counts[p] -= 1
                if counts[p] == 0:
                    del counts[p]
            left += 1
        best = max(best, right - left + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'At most k distinct',
  templateName: 'window-distinct-limit',
  title: 'Longest subarray with at most k distinct prime factors',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Limit', text: 'Change the number of distinct values the window may hold.' },
    { name: 'Feature', text: 'Change what each value contributes, such as its prime factors.' },
    { name: 'Exact', text: 'Count windows with exactly k distinct values by subtracting two counts.' },
  ],
  patterns: [
    { name: 'Grow and shrink', text: 'Extend the right side and shrink the left until the limit holds.' },
    { name: 'Count map', text: 'A counter tracks how many times each feature appears.' },
    { name: 'Best length', text: 'Keep the longest valid window.' },
  ],
};
