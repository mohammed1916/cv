// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix-sum window count: count subarrays whose sums are far apart by using sorted prefix sums.

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'count subarrays by prefix sums' },
  { number: 974, title: 'Subarray Sums Divisible by K', relation: 'similar_to', pattern: 'prefix sums with a lookup' },
];

const CODE = `def count_distant_sum_subarrays(nums, d):
    n = len(nums)
    count = 0
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += nums[j]
            if abs(total) > d:
                count += 1
    return count
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Count subarrays by sum range',
  templateName: 'prefix-range-count',
  title: 'Count subarrays with distant sums',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance', text: 'Change the distance test on the sum.' },
    { name: 'Lookup', text: 'Use sorted prefix sums and binary search when the input is large.' },
    { name: 'Bounds', text: 'Restrict the subarray length when the task limits it.' },
  ],
  patterns: [
    { name: 'Prefix sums', text: 'A subarray sum is a difference of prefix sums.' },
    { name: 'Sorted lookup', text: 'Binary search counts the prefixes in a range quickly.' },
    { name: 'Count pairs', text: 'Each pair of prefixes gives one subarray.' },
  ],
};
