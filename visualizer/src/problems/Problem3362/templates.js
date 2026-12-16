// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Greedy with a heap',
  templateName: 'approach-greedy-with-a-heap',
  title: 'Zero Array Transformation III',
  similarProblems: [
    { number: 3355, title: 'Zero Array Transformation I', relation: 'similar_to', pattern: 'check that the queries covering each index suffice' },
    { number: 3356, title: 'Zero Array Transformation II', relation: 'similar_to', pattern: 'queries applied in order with a difference array' },
    { number: 1353, title: 'Maximum Number of Events That Can Be Attended', relation: 'similar_to', pattern: 'heap ordered by the farthest end' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Order of queries', text: 'If the first k queries must be used in order, binary search on k instead of dropping queries.' },
    { name: 'Variable decrement', text: 'If a query lowers by a chosen amount, store that amount in the difference array instead of 1.' },
    { name: 'Count kept', text: 'Return the queries kept instead of removed; the answer is total minus removed.' },
  ],
  patterns: [],
};
