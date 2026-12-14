// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps running counts of ones on the left and zeros on the right, so each split's score is known from prefix sums.
import { python } from './algorithm';

const SIMILAR = [
  { number: 724, title: 'Find Pivot Index', relation: 'similar_to', pattern: 'a prefix sum compared with a suffix sum' },
  { number: 238, title: 'Product of Array Except Self', relation: 'similar_to', pattern: 'prefix and suffix values combined per position' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'running totals over a prefix' },
];

export const template = {
  category: 'Prefix counts',
  pattern: 'Prefix and suffix scores',
  templateName: 'prefix-suffix-scores',
  title: 'Find the highest score split of a binary array',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Lowest score', text: 'Keep the lowest score instead of the highest.' },
    { name: 'Other score', text: 'Score a split differently with the same prefix counts.' },
    { name: 'All indices', text: 'Return every split with the best score.' },
  ],
  patterns: [
    { name: 'Zeros left, ones right', text: 'A split scores zeros on its left plus ones on its right.' },
    { name: 'Running counts', text: 'Each split is scored from running counts in one pass.' },
    { name: 'Best so far', text: 'Only the best split and its score are kept.' },
  ],
};
