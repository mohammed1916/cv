// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an upper-bound binary search on a sorted array: find the first value above the target, and wrap to the start when none exists.
import { python } from './algorithm';

const SIMILAR = [
  { number: 704, title: 'Binary Search', relation: 'similar_to', pattern: 'halve a sorted range until the target is found' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'the position where a value would sit in a sorted array' },
  { number: 34, title: 'Find First and Last Position of Element in Sorted Array', relation: 'similar_to', pattern: 'two bounds found by binary search' },
];

export const template = {
  category: 'Binary Search',
  pattern: 'Upper-bound search with wraparound',
  templateName: 'upper-bound-search',
  title: 'Smallest letter greater than target',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Lower bound', text: 'Use the first position with a value at least the target when equal letters are not allowed to count.' },
    { name: 'No wrap', text: 'Return a sentinel instead of the first letter when the answer must stay inside the list.' },
    { name: 'Numeric values', text: 'The same search works on any sorted numbers; only the comparison changes.' },
  ],
  patterns: [
    { name: 'Strict comparison', text: 'A value equal to the target is skipped, so the search compares with greater-than rather than greater-or-equal.' },
    { name: 'Halve the range', text: 'Each comparison discards the half that cannot hold the answer.' },
    { name: 'Wrap at the end', text: 'If no letter is greater, the first letter is the answer.' },
  ],
};
