// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a stack where each entry also stores the largest value at or below it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 155, title: 'Min Stack', relation: 'similar_to', pattern: 'a stack that stores the best value so far with each entry' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'ordered operations with a fast lookup' },
  { number: 432, title: 'All O(1) Data Structure', relation: 'similar_to', pattern: 'constant-time updates with a count per key' },
];

export const template = {
  category: 'Stack',
  pattern: 'Two stacks for values and maxima',
  templateName: 'max-stack-pair',
  title: 'Max stack',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Min instead of max', text: 'Store the minimum with each entry and the same pop rule applies.' },
    { name: 'Pop max', text: 'Remove the largest value, keeping the entries in order for other pops.' },
    { name: 'Lazy removal', text: 'Mark removed values and skip them when they reach the top.' },
  ],
  patterns: [
    { name: 'Store the best so far', text: 'Each entry keeps the largest value at or below it in the stack.' },
    { name: 'Pop keeps the answer', text: 'Popping the top also drops its stored maximum, so the answer stays right.' },
    { name: 'Linear pop max', text: 'Popping the maximum needs a scan when values are not indexed.' },
  ],
};
