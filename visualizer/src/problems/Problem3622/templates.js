// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Digit pass',
  templateName: 'approach-digit-pass',
  title: 'Check Divisibility by Digit Sum and Product',
  similarProblems: [
    { number: 1281, title: 'Subtract the Product and Sum of Digits of an Integer', relation: 'similar_to', pattern: 'one pass over the digits' },
    { number: 3099, title: 'Harshad Number', relation: 'similar_to', pattern: 'divisibility by digit sum' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Other base', text: 'Use the digits of another base.' },
    { name: 'Zero digit', text: 'A zero digit makes the product 0, so the divisor is the sum.' },
    { name: 'Single test', text: 'Test only the sum or only the product.' },
  ],
  patterns: [],
};
