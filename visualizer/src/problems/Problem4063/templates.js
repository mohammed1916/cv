// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix-residue scan with one negation: keep the earliest prefix for each residue, with and without a flip.

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'earlier prefix with a matching value' },
  { number: 974, title: 'Subarray Sums Divisible by K', relation: 'similar_to', pattern: 'earliest prefix for each remainder' },
];

const CODE = `def longest_divisible_one_negation(nums, k):
    best = 0
    for i in range(len(nums)):
        for j in range(i, len(nums)):
            window = nums[i:j + 1]
            s_plain = sum(window)
            for flip in range(len(window)):
                s = s_plain - 2 * window[flip]
                if s % k == 0 and len(window) > best:
                    best = len(window)
    return best
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Earliest prefix per residue with one flip',
  templateName: 'residue-one-flip',
  title: 'Longest subarray divisible by k with at most one negation I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Flips', text: 'Change the number of negations allowed.' },
    { name: 'Divisor', text: 'Change k to the divisor used by the task.' },
    { name: 'Output', text: 'Return the subarray itself when the task asks for it.' },
  ],
  patterns: [
    { name: 'Two maps', text: 'Keep the earliest prefix per residue, once without a flip and once with one.' },
    { name: 'Residue', text: 'Divisibility depends only on the remainder.' },
    { name: 'Longest', text: 'The earliest matching prefix gives the longest subarray.' },
  ],
};
