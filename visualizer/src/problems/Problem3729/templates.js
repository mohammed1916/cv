// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template works on a sorted array: each subarray's sum of values is checked for divisibility by k with prefix remainders.

const SIMILAR = [
  { number: 974, title: 'Subarray Sums Divisible by K', relation: 'variation_of', pattern: 'prefix remainders modulo k count matching subarrays' },
  { number: 523, title: 'Continuous Subarray Sum', relation: 'similar_to', pattern: 'a repeated remainder marks a divisible span' },
];

const CODE = `from collections import Counter

def count_divisible_subarrays(sorted_nums, k):
    # subarrays of a sorted array: count those whose sum is divisible by k
    count = 0
    remainders = Counter({0: 1})         # prefix remainders seen so far
    running = 0
    for x in sorted_nums:
        running = (running + x) % k
        count += remainders[running]
        remainders[running] += 1
    return count
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Prefix remainders and a counter',
  templateName: 'prefix-remainder-count',
  title: 'Count distinct subarrays divisible by K in sorted array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distinct', text: 'Skip repeated subarrays when the statement counts distinct ones only.' },
    { name: 'Modulus', text: 'Change k in the remainder step when the divisor changes.' },
  ],
  patterns: [
    { name: 'Same remainder', text: 'Two prefixes with the same remainder bound a subarray with sum divisible by k.' },
    { name: 'Count as you go', text: 'Each new prefix adds the number of earlier prefixes that match it.' },
  ],
};
