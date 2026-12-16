// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Fix the remainder, then sort descending.
import { python } from './algorithm';

const SIMILAR = [
  { number: 179, title: "Largest Number", relation: "similar_to", pattern: "order digits to make the largest value" },
  { number: 402, title: "Remove K Digits", relation: "similar_to", pattern: "remove digits to optimize the number" },
  { number: 1262, title: "Greatest Sum Divisible by Three", relation: "similar_to", pattern: "track sums by remainder modulo three" },
];

export const template = {
  category: "Greedy Digits",
  pattern: "Fix the remainder, then sort descending",
  templateName: "fix-the-remainder-then-sort-descending",
  title: "Largest Multiple of Three",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Divisor", text: "Another divisor changes which remainders are tracked." },
    { name: "Smallest instead", text: "Sort ascending and handle leading zeros." },
  ],
  patterns: [
    { name: "Digit sum rule", text: "A number is divisible by three when its digit sum is." },
    { name: "Drop the smallest", text: "Remove the least valuable digits needed." },
  ],
};
