// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Length and count per index.
import { python } from './algorithm';

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'variation_of', pattern: 'the same table without counts' },
  { number: 334, title: 'Increasing Triplet Subsequence', relation: 'similar_to', pattern: 'looks for an increasing chain' },
  { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'an increasing run on a list' },
];

export const template = {
  category: 'DP',
  pattern: 'Length and count per index',
  templateName: 'length-and-count-per-index',
  title: 'Number of Longest Increasing Subsequence',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other order', text: 'Flip the comparison for a non-increasing chain.' },
    { name: 'Faster version', text: 'Use a tree to find the best length below a value quickly.' },
  ],
  patterns: [
    { name: 'Extend shorter', text: 'A longer chain through j keeps the number of ways of j.' },
    { name: 'Equal length adds', text: 'Ways from different parents with the same length are added.' },
  ],
};
