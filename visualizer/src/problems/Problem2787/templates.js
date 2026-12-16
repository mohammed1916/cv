// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "0/1 knapsack over powers",
  templateName: "ways-to-express-an-integer-as-sum-of-powers",
  title: "Ways to Express an Integer as Sum of Powers",
  similarProblems: [
    { number: 518, title: 'Coin Change II', relation: 'similar_to', pattern: 'count the ways to reach a total from a set of values' },
    { number: 279, title: 'Perfect Squares', relation: 'similar_to', pattern: 'build a total from powers of integers' },
  ],
  code: python,
  commonChanges: [
    { name: 'Reuse allowed', text: 'If a base may be used more than once, update sums from low to high instead of high to low.' },
    { name: 'Other exponent', text: 'Change the power to a different exponent to change which bases fit under n.' },
  ],
  patterns: [
    { name: "0/1 knapsack over powers", text: "Each base can be used at most once, so process bases and update sums from high to low." },
  ],
};
