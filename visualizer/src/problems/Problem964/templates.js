// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a base expansion: read the target in base x, and at each digit choose the cheapest way to write it with copies of x.
import { python } from './algorithm';

const SIMILAR = [
  { number: 970, title: 'Powerful Integers', relation: 'similar_to', pattern: 'powers of two bases bounded by a limit' },
  { number: 780, title: 'Reaching Points', relation: 'similar_to', pattern: 'work backwards from the target instead of building it up' },
  { number: 1009, title: 'Complement of Base 10 Integer', relation: 'similar_to', pattern: 'digit-by-digit work in a chosen base' },
];

export const template = {
  category: 'Math',
  pattern: 'Base expansion with greedy digit cost',
  templateName: 'base-expansion',
  title: 'Least operators to express number',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Recursive form', text: 'Recurse on the quotient and remainder of the target by x, keeping the cheapest cost at each level.' },
    { name: 'Dynamic programming', text: 'Keep two costs per digit, one that overshoots and one that undershoots, and carry them forward.' },
    { name: 'Other operators', text: 'Change the per-digit cost table when the allowed operators differ.' },
  ],
  patterns: [
    { name: 'Digits in base x', text: 'Each base-x digit is a count of copies at one power, so the digits set the costs.' },
    { name: 'Overshoot or undershoot', text: 'A digit can be reached by adding copies or by going one power higher and subtracting.' },
    { name: 'Cost per digit', text: 'The total cost is the sum of per-digit costs, so each digit is decided on its own with a carry.' },
  ],
};
