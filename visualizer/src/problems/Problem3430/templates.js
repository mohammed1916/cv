// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sliding window of fixed maximum size that tracks the running min and max.

const SIMILAR = [
  { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'a monotonic deque keeps the largest value in a moving window' },
  { number: 2104, title: 'Sum of Subarray Ranges', relation: 'similar_to', pattern: 'add each subarray maximum and subtract each minimum' },
];

const CODE = `from collections import deque

def sum_min_max_at_most_k(nums, k):
    total = 0
    for start in range(len(nums)):
        lo = hi = nums[start]
        for end in range(start, min(len(nums), start + k)):
            lo = min(lo, nums[end])
            hi = max(hi, nums[end])
            total += lo + hi
    return total
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Running min and max over a size cap',
  templateName: 'capped-running-extremes',
  title: 'Sum of minimum and maximum over short subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Size cap', text: 'Change the end bound to match the maximum subarray size.' },
    { name: 'Aggregate', text: 'Replace the running sum with a product or count when the output changes.' },
    { name: 'Speed', text: 'Use monotonic deques when the input is large enough that a scan per start is too slow.' },
  ],
  patterns: [
    { name: 'Extend one end', text: 'Each start extends its subarray one element at a time, updating the extremes.' },
    { name: 'Cap the length', text: 'The inner loop stops at the size cap, which keeps the work bounded.' },
  ],
};
