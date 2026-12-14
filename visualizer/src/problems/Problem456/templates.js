// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a single right-to-left pass with a stack that keeps candidate values for the middle position.
import { python } from './algorithm';

const SIMILAR = [
  { number: 907, title: 'Sum of Subarray Minimums', relation: 'similar_to', pattern: 'a monotonic stack that tracks the nearest smaller value on each side' },
  { number: 496, title: 'Next Greater Element I', relation: 'similar_to', pattern: 'a stack that pops values once a larger value appears' },
  { number: 503, title: 'Next Greater Element II', relation: 'variation_of', pattern: 'the same stack walk over a circular array' },
];

export const template = {
  category: 'Stack',
  pattern: 'Monotonic stack with a minimum bound',
  templateName: 'monotonic-stack-pattern',
  title: '132 Pattern',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Scan from the right', text: 'Walk the array backwards and keep the largest value that is still below the top.' },
    { name: 'Count instead of test', text: 'Count the patterns rather than returning whether one exists.' },
    { name: 'Longer patterns', text: 'Extend the stack idea to a pattern of more numbers with one stack per level.' },
  ],
  patterns: [
    { name: 'Track the third value', text: 'Keep the largest value that could still act as the middle number of the pattern.' },
    { name: 'Pop while smaller', text: 'Popping keeps the stack decreasing, so the best candidate is on top.' },
    { name: 'One pass', text: 'Each value is pushed and popped at most once.' },
  ],
};
