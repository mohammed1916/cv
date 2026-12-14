// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is interval DP: the best cost of a span is built from the best costs of smaller spans, joined at a split point where the printer's colour repeats.
import { python } from './algorithm';

const SIMILAR = [
  { number: 312, title: 'Burst Balloons', relation: 'similar_to', pattern: 'interval DP chooses the last action in a span' },
  { number: 1039, title: 'Minimum Score Triangulation of Polygon', relation: 'similar_to', pattern: 'split an interval at a vertex and combine the two halves' },
  { number: 516, title: 'Longest Palindromic Subsequence', relation: 'similar_to', pattern: 'a table over endpoints extended from inner spans' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Interval DP over spans',
  templateName: 'interval-dp',
  title: 'Strange printer',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Print from the left', text: 'Fix the first character, then merge later equal characters into the same pass, which removes one split.' },
    { name: 'Count passes only', text: 'Store only the minimum count per span; the reconstruction of the splits is not needed for the answer.' },
    { name: 'Memoised recursion', text: 'Recurse on (left, right) with a cache instead of filling a table bottom-up.' },
  ],
  patterns: [
    { name: 'Spans first', text: 'Solve shorter spans first, so each span can read finished answers for its parts.' },
    { name: 'Matching endpoints', text: 'When the ends have the same colour, one pass can cover both ends, so the cost is at most the inner cost plus one.' },
    { name: 'Split point', text: 'Try each split of the span and keep the cheapest total.' },
  ],
};
