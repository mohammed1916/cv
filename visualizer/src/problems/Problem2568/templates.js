// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy bit walk: fill powers of two in order until one is missing from the set.

const CODE = `def minimum_impossible_or(nums):
    present = set(nums)
    p = 1
    while p in present:      # every value that is a power of two must be formed
        p <<= 1
    return p
`;

const SIMILAR = [
  { number: 41, title: 'First Missing Positive', relation: 'similar_to', pattern: 'smallest value that never appears' },
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'find the missing value in a range' },
];

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Smallest missing power of two',
  templateName: 'first-missing-power',
  title: 'Minimum impossible OR',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target set', text: 'Change the set of values that must be formed, and the search checks that set instead.' },
    { name: 'Bit width', text: 'Bound the loop by the largest bit width when the inputs have a limit.' },
  ],
  patterns: [
    { name: 'Powers first', text: 'The smallest unreachable value is always a power of two.' },
    { name: 'Stop at the first gap', text: 'The first missing power is the answer, so stop there.' },
  ],
};
