// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix score with first-seen positions: a tiring day adds one, a quiet day subtracts one, and a positive total means a longer well-performing interval.
import { python } from './algorithm';

const SIMILAR = [
  { number: 525, title: 'Contiguous Array', relation: 'similar_to', pattern: 'a running balance with its first position' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix sums compared at a distance' },
  { number: 974, title: 'Subarray Sums Divisible by K', relation: 'similar_to', pattern: 'prefix sums with a modular key' },
];

export const template = {
  category: 'Prefix Sum',
  pattern: 'Prefix score first index',
  templateName: 'prefix-score-first-index',
  title: 'Longest well-performing interval',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count only', text: 'Count the number of well-performing intervals instead of the longest by keeping counts per score.' },
    { name: 'Quadratic check', text: 'Test every pair of prefixes; it is simpler but too slow for large inputs.' },
    { name: 'Return the bounds', text: 'Keep the first index with each score to report where the longest interval starts.' },
  ],
  patterns: [
    { name: 'Store the first seen', text: 'The earliest position with a given score gives the longest interval ending later.' },
    { name: 'Positive means good', text: 'A running total above zero means the interval so far is well performing.' },
    { name: 'Check the threshold', text: 'When the score is positive, the whole prefix counts; otherwise look for a earlier prefix one lower.' },
  ],
};
