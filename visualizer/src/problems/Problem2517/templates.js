import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
const SIMILAR = [
  { number: 1552, title: 'Magnetic Force Between Two Balls', relation: 'similar_to', pattern: 'binary search the gap, greedy check over sorted values' },
  { number: 2226, title: 'Maximum Candies Allocated to K Children', relation: 'similar_to', pattern: 'binary search the answer with a counting check' },
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'binary search on the answer with a greedy test' },
];

export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "maximum-tastiness-of-candy-basket",
  title: "Maximum Tastiness of Candy Basket",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Pick count', text: 'A different number of candies only changes the greedy count that must reach k.' },
    { name: 'Minimum gap', text: 'If you wanted the smallest gap instead, the test direction flips.' },
  ],
  patterns: [
    { name: 'Binary search the gap', text: 'Test a candidate gap with a greedy pick over the sorted prices.' },
    { name: 'Greedy check', text: 'Take the first price, then the next price at least the gap above it.' },
  ],
};
