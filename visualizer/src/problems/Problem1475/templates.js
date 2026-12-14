// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a stack of indices still waiting for a value no larger than theirs, and pops each one when that value arrives.
import { python } from './algorithm';

const SIMILAR = [
  { number: 496, title: 'Next Greater Element I', relation: 'similar_to', pattern: 'a monotonic stack finds the next value for each position' },
  { number: 739, title: 'Daily Temperatures', relation: 'similar_to', pattern: 'pops waiting positions when a value resolves them' },
  { number: 503, title: 'Next Greater Element II', relation: 'variation_of', pattern: 'the same stack, run over a circular array' },
];

export const template = {
  category: 'Monotonic stack',
  pattern: 'Next value by stack',
  templateName: 'monotonic-stack-next-value',
  title: 'Final prices with a special discount',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Next larger', text: 'Reverse the comparison to find the next larger value.' },
    { name: 'Circular', text: 'Scan the array twice to handle wrap-around.' },
    { name: 'Discount amount', text: 'Subtract the found value from the price at pop time.' },
  ],
  patterns: [
    { name: 'Waiting list', text: 'Positions wait on the stack until a value that resolves them arrives.' },
    { name: 'Each position pops once', text: 'Every position is pushed and popped at most once, so the scan is linear.' },
    { name: 'Equal values count', text: 'The discount uses a value that is equal or lower, so equal values resolve waiting positions.' },
  ],
};
