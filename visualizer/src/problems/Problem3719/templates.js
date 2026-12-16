// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans subarrays from each start and tracks counts of distinct even and odd values; it keeps the longest balanced one.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a running count that must match a target' },
  { number: 525, title: 'Contiguous Array', relation: 'similar_to', pattern: 'a balance value that repeats marks a balanced subarray' },
];

const CODE = `def longest_balanced_subarray(nums):
    best = 0
    for i in range(len(nums)):
        evens, odds = set(), set()
        for j in range(i, len(nums)):
            (evens if nums[j] % 2 == 0 else odds).add(nums[j])
            if len(evens) == len(odds):  # same number of distinct evens and odds
                best = max(best, j - i + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Balanced distinct counts',
  templateName: 'distinct-parity-balance',
  title: 'Longest balanced subarray I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Groups', text: 'Split by another property when the balance uses a different split.' },
    { name: 'Speed', text: 'Use a sliding window with counts when the array is long.' },
  ],
  patterns: [
    { name: 'Distinct, not total', text: 'Repeated values count once, so each set is tracked separately.' },
    { name: 'Check each end', text: 'Each end is tested against the running sets, and the longest balanced one is kept.' },
  ],
};
