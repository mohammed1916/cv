// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template halves a range that contains the answer, using a test that says which half to keep.
import { python } from './algorithm';

const SIMILAR = [
  { number: 704, title: 'Binary Search', relation: 'similar_to', pattern: 'halves a sorted range with the same left, right and middle bookkeeping' },
  { number: 278, title: 'First Bad Version', relation: 'variation_of', pattern: 'a yes or no oracle decides which half holds the answer' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'narrows a range until one position remains' },
];

export const template = {
  category: 'Binary search',
  pattern: 'Halve the range with an oracle',
  templateName: 'binary-search-oracle-halving',
  title: 'Guess number higher or lower',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Search for the first true', text: 'Keep the left end when the test is true and move the right end inward, to find the first position that passes.' },
    { name: 'Different oracle answer', text: 'Map the answer to the direction of the next half; the range update does not change.' },
    { name: 'Range of values', text: 'Set the bounds to the allowed range of values, not the array indices.' },
  ],
  patterns: [
    { name: 'Discard half', text: 'Each guess removes the middle and everything on one side, so the range halves.' },
    { name: 'Logarithmic guesses', text: 'Halving n down to one takes about log base two of n guesses.' },
    { name: 'Overflow-safe middle', text: 'Compute the middle as left plus half the width to avoid overflow when the range is large.' },
  ],
};
