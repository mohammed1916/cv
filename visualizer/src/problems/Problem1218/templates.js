// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'hash map by value' },
  { number: 1027, title: 'Longest Arithmetic Subsequence', relation: 'similar_to', pattern: 'hash map by value' },
  { number: 128, title: 'Longest Consecutive Sequence', relation: 'similar_to', pattern: 'hash map by value' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Hash map by value',
  templateName: 'dp-map-by-value',
  title: 'Longest Arithmetic Subsequence of Given Difference',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Step', text: 'Change the fixed difference.' },
    { name: 'Key', text: 'Index by value or by index and difference.' },
  ],
  patterns: [
    { name: 'Map of best length', text: 'Store the best chain ending at each value.' },
    { name: 'One pass', text: 'Update as you scan.' },
  ],
};
