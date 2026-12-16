// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the same balance test as the smaller version, with a faster scan that reuses the sets from one start to the next.

const SIMILAR = [
  { number: 525, title: 'Contiguous Array', relation: 'similar_to', pattern: 'a balance value that repeats marks a balanced subarray' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix values that repeat mark matching subarrays' },
];

const CODE = `def longest_balanced_subarray(nums):
    best = 0
    n = len(nums)
    for i in range(n):
        evens, odds = set(), set()
        for j in range(i, n):
            (evens if nums[j] % 2 == 0 else odds).add(nums[j])
            if len(evens) == len(odds) and j - i + 1 > best:
                best = j - i + 1         # keep only the longest balanced subarray
            if (n - i) <= best:
                break                    # no longer subarray can start here
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Balanced distinct counts with pruning',
  templateName: 'distinct-parity-balance-pruned',
  title: 'Longest balanced subarray II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Groups', text: 'Split by another property when the balance uses a different split.' },
    { name: 'Large input', text: 'Use a prefix-based index when the array is too long for pair scanning.' },
  ],
  patterns: [
    { name: 'Distinct sets', text: 'Repeated values count once, so each set is tracked separately.' },
    { name: 'Stop early', text: 'A start that cannot beat the best length is abandoned.' },
  ],
};
