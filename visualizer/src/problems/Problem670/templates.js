// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Last occurrence table.
import { python } from './algorithm';

const SIMILAR = [
  { number: 402, title: 'Remove K Digits', relation: 'similar_to', pattern: 'edits digits to get the best number' },
  { number: 738, title: 'Monotone Increasing Digits', relation: 'similar_to', pattern: 'works on the digits of a number' },
  { number: 556, title: 'Next Greater Element III', relation: 'similar_to', pattern: 'swaps digits to get a larger number' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Last occurrence table',
  templateName: 'last-occurrence-swap',
  title: 'Maximum Swap',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Smallest result', text: 'Swap to get the smallest number with the mirrored rule.' },
    { name: 'More swaps', text: 'Repeat the steps for each allowed swap.' },
  ],
  patterns: [
    { name: 'Leftmost gain', text: 'The first digit with a larger digit after it gains the most from a swap.' },
    { name: 'Last copy', text: 'Swapping with the last copy of the larger digit gives the biggest number.' },
  ],
};
