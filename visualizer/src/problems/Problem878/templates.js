// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1201, title: "Ugly Number III", relation: 'similar_to', pattern: "same counting with three divisors" },
  { number: 1283, title: "Find the Smallest Divisor Given a Threshold", relation: 'similar_to', pattern: "binary search the answer" },
  { number: 875, title: "Koko Eating Bananas", relation: 'similar_to', pattern: "binary search on a monotone count" },
];

export const template = {
  category: "Binary search",
  pattern: "Search the answer with counting",
  templateName: "nth-magical-number",
  title: "Nth Magical Number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Divisor count", text: "Add more terms with inclusion-exclusion for more divisors." },
    { name: "Search bounds", text: "Upper bound is n times the smaller divisor." },
  ],
  patterns: [
    { name: "Count function", text: "Count numbers up to x as x/a + x/b - x/lcm." },
    { name: "Smallest satisfying", text: "Find the smallest x whose count reaches n." },
  ],
};
