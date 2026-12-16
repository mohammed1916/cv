// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a single modulo step: each decrement lowers the sum by one, so the fewest steps is the remainder.

const SIMILAR = [
  { number: 2551, title: 'Put Marbles in Bags', relation: 'similar_to', pattern: 'a greedy count from a sum' },
  { number: 1685, title: 'Sum of Absolute Differences in a Sorted Array', relation: 'similar_to', pattern: 'a direct formula from the total' },
];

const CODE = `def min_ops_divisible(nums, k):
    total = sum(nums)
    # each decrement reduces the sum by 1, so the fewest is the remainder
    return total % k
`;

export const template = {
  category: 'Math',
  pattern: 'Remainder is the answer',
  templateName: 'remainder-step',
  title: 'Fewest decrements to make the sum divisible',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Step size', text: 'Change the step when each operation lowers the sum by a different amount.' },
    { name: 'Direction', text: 'Use k minus the remainder when increments are allowed instead.' },
    { name: 'Both ways', text: 'Take the smaller of increments and decrements when both are allowed.' },
  ],
  patterns: [
    { name: 'Remainder', text: 'The remainder is how far the sum is from the nearest multiple below.' },
    { name: 'Constant time', text: 'The answer needs only the total, not each element.' },
  ],
};
