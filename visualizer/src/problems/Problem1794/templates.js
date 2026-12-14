// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template compares every start pair in a grid, extending each match while characters agree, and keeps a running best.
import { python } from './algorithm';

const SIMILAR = [
  { number: 718, title: 'Maximum Length of Repeated Subarray', relation: 'similar_to', pattern: 'every start pair of two sequences is checked, extending while they match' },
  { number: 1143, title: 'Longest Common Subsequence', relation: 'similar_to', pattern: 'a grid over the two strings, with each cell reading its neighbours' },
  { number: 583, title: 'Delete Operation for Two Strings', relation: 'variation_of', pattern: 'a comparison grid over two strings, read to count the differences' },
];

export const template = {
  category: 'String Grid',
  pattern: 'Compare every start pair, track the best',
  templateName: 'start-pair-scan',
  title: 'Count matching pairs with the smallest gap',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different gap measure', text: 'Measure the gap differently; only the comparison that resets the count changes.' },
    { name: 'Longest match instead', text: 'Keep the length of the longest match rather than a count of pairs.' },
    { name: 'Return value', text: 'Return the pairs themselves, or only the smallest gap.' },
  ],
  patterns: [
    { name: 'Reset on a better gap', text: 'A smaller gap starts a new count, and an equal gap adds to it, so one pass gives both answers.' },
    { name: 'One witness is enough', text: 'A single matching letter is enough to form a pair with the minimum gap, which keeps the check cheap.' },
    { name: 'Compare every start', text: 'Every start pair is compared once, so the cost is the product of the two lengths.' },
  ],
};
