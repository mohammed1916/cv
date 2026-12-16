// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Best left and best right windows.
import { python } from './algorithm';

const SIMILAR = [
  { number: 123, title: 'Best Time to Buy and Sell Stock III', relation: 'similar_to', pattern: 'combines two or three best non-overlapping parts' },
  { number: 1031, title: 'Maximum Sum of Two Non-Overlapping Subarrays', relation: 'similar_to', pattern: 'the two-window form of this problem' },
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'uses window sums on an array' },
];

export const template = {
  category: 'DP',
  pattern: 'Best left and best right windows',
  templateName: 'best-left-middle-right',
  title: 'Maximum Sum of 3 Non-Overlapping Subarrays',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Two windows', text: 'Drop the middle window for the two-window form.' },
    { name: 'More windows', text: 'Use a table over the count of windows used.' },
  ],
  patterns: [
    { name: 'Window sums', text: 'Window sums come from prefix sums in constant time.' },
    { name: 'Fix the middle', text: 'Try each middle start and add the best left and right.' },
  ],
};
