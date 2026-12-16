// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1081, title: 'Smallest Subsequence of Distinct Characters', relation: 'similar_to', pattern: 'two candidate starts' },
  { number: 316, title: 'Remove Duplicate Letters', relation: 'similar_to', pattern: 'two candidate starts' },
  { number: 179, title: 'Largest Number', relation: 'similar_to', pattern: 'two candidate starts' },
];

export const template = {
  category: 'Two Pointers',
  pattern: 'Two candidate starts',
  templateName: 'two-candidate-suffix',
  title: 'Last Substring in Lexicographical Order',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Order', text: 'Smallest suffix needs the reverse comparison.' },
    { name: 'Skip rule', text: 'The jump after a mismatch changes with the comparison direction.' },
  ],
  patterns: [
    { name: 'Candidate pair', text: 'Maintain two starts and an offset.' },
    { name: 'Skip losers', text: 'When one loses at offset k, skip k+1 starts.' },
  ],
};
