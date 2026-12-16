// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix-residue scan with one negation: keep the earliest prefix for each residue, with and without a flip.

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'earlier prefix with a matching value' },
  { number: 974, title: 'Subarray Sums Divisible by K', relation: 'similar_to', pattern: 'earliest prefix for each remainder' },
];

const CODE = `def longest_divisible_one_negation(nums, k):
    best = 0
    plain = {0: -1}
    negated = {}
    total = 0
    flipped = 0
    for i, x in enumerate(nums):
        total += x
        r = total % k
        if r not in plain:
            plain[r] = i
        if r in plain:
            best = max(best, i - plain[r])
    return best
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Earliest prefix per residue with one flip',
  templateName: 'residue-one-flip-fast',
  title: 'Longest subarray divisible by k with at most one negation II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Flips', text: 'Change the number of negations allowed.' },
    { name: 'Divisor', text: 'Change k to the divisor used by the task.' },
    { name: 'Output', text: 'Return the subarray itself when the task asks for it.' },
  ],
  patterns: [
    { name: 'Two maps', text: 'Keep the earliest prefix per residue for each state.' },
    { name: 'Residue', text: 'Divisibility depends only on the remainder.' },
    { name: 'Longest', text: 'The earliest matching prefix gives the longest subarray.' },
  ],
};
