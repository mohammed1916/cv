// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a sliding window that tracks the sum of distinct values inside it.

const SIMILAR = [
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'shrink from the left while the window still meets the target' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'sliding window that tracks distinct values' },
];

const CODE = `from collections import Counter

def min_length_distinct_sum(nums, k):
    count = Counter()
    distinct_sum = 0
    best = float("inf")
    left = 0
    for right, x in enumerate(nums):
        if count[x] == 0:
            distinct_sum += x
        count[x] += 1
        while left <= right and distinct_sum >= k:
            best = min(best, right - left + 1)
            y = nums[left]
            count[y] -= 1
            if count[y] == 0:
                distinct_sum -= y
            left += 1
    return best if best != float("inf") else -1
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Distinct sum window',
  templateName: 'distinct-sum-window',
  title: 'Minimum subarray length with distinct sum at least K',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target test', text: 'Change the comparison to the threshold or equality the statement uses.' },
    { name: 'Value weight', text: 'Change what counts as a distinct value, such as a transformed key.' },
  ],
  patterns: [
    { name: 'Count map', text: 'A count per value tells when a value enters or leaves the distinct sum.' },
    { name: 'Shrink when valid', text: 'Once the window is valid, shrinking the left end finds shorter answers.' },
  ],
};
