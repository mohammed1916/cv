// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template turns each value into +1 or -1 against the target, then counts subarrays with a positive sum using prefix sums.

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix sums counted with a hash map' },
  { number: 169, title: 'Majority Element', relation: 'similar_to', pattern: 'the target value must appear more than half the time' },
];

const CODE = `def count_majority_subarrays(nums, target):
    signs = [1 if x == target else -1 for x in nums]
    prefix = [0]
    for s in signs:
        prefix.append(prefix[-1] + s)
    count = 0
    for j in range(1, len(prefix)):      # each subarray end
        for i in range(j):               # each start before it
            if prefix[j] - prefix[i] > 0:
                count += 1
    return count
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Signs and positive subarray sums',
  templateName: 'sign-prefix-count',
  title: 'Count subarrays with majority element I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Majority', text: 'Change the sign rule when a stricter or looser majority is required.' },
    { name: 'Speed', text: 'Count prefix values with a Fenwick tree for long arrays.' },
  ],
  patterns: [
    { name: 'Signs as steps', text: 'A subarray has positive sum when the target count beats the rest.' },
    { name: 'Prefix difference', text: 'Each subarray sum is a difference of two prefix values.' },
  ],
};
