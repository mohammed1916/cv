// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'state by last value' },
  { number: 354, title: 'Russian Doll Envelopes', relation: 'similar_to', pattern: 'state by last value' },
  { number: 673, title: 'Number of Longest Increasing Subsequence', relation: 'similar_to', pattern: 'state by last value' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'State by last value',
  templateName: 'dp-last-value',
  title: 'Make Array Strictly Increasing',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Choice', text: 'Allow replacement or keeping at each index.' },
    { name: 'Search', text: 'Use bisect to find the next larger value.' },
  ],
  patterns: [
    { name: 'Sorted helper array', text: 'Sort the replacement values once.' },
    { name: 'Map of states', text: 'Keep the minimum operations for each last value.' },
  ],
};
