// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Binary search on the answer.
import { python } from './algorithm';

const SIMILAR = [
  { number: 378, title: 'Kth Smallest Element in a Sorted Matrix', relation: 'similar_to', pattern: 'counts values at or below a guess' },
  { number: 719, title: 'Find K-th Smallest Pair Distance', relation: 'similar_to', pattern: 'binary searches a value and counts pairs' },
  { number: 786, title: 'K-th Smallest Prime Fraction', relation: 'similar_to', pattern: 'finds a kth value by counting below a guess' },
];

export const template = {
  category: 'Binary search',
  pattern: 'Binary search on the answer',
  templateName: 'binary-search-answer-count',
  title: 'Kth Smallest Number in Multiplication Table',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different table', text: 'Change the count function to match the new table rule.' },
    { name: 'Heap version', text: 'Use a heap of row heads for a small k.' },
  ],
  patterns: [
    { name: 'Count below a guess', text: 'Counting is cheap even when the table is huge.' },
    { name: 'Smallest with enough count', text: 'The answer is the smallest value whose count reaches k.' },
  ],
};
