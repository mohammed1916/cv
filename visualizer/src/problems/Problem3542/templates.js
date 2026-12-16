// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Monotonic stack',
  templateName: 'approach-monotonic-stack',
  title: 'Minimum Operations to Convert All Elements to Zero',
  similarProblems: [
    { number: 1526, title: 'Minimum Number of Increments on Subarrays to Form a Target Array', relation: 'similar_to', pattern: 'count rises over neighbours' },
    { number: 739, title: 'Daily Temperatures', relation: 'similar_to', pattern: 'monotonic stack' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Zero already present', text: 'Zeros reset the stack; values after them start a new group.' },
    { name: 'Range limits', text: 'If an operation can cover a limited range, split the array at limits.' },
    { name: 'Return operations', text: 'Count a new operation each time a value is pushed.' },
  ],
  patterns: [],
};
