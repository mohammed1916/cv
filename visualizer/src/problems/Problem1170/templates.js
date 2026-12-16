// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1365, title: 'How Many Numbers Are Smaller Than the Current Number', relation: 'similar_to', pattern: 'frequency of the smallest letter' },
  { number: 1636, title: 'Sort Array by Increasing Frequency', relation: 'similar_to', pattern: 'frequency of the smallest letter' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'frequency of the smallest letter' },
];

export const template = {
  category: 'Sorting',
  pattern: 'Frequency of the smallest letter',
  templateName: 'min-letter-frequency',
  title: 'Compare Strings by Frequency of the Smallest Character',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Metric', text: 'Change the feature computed for each word.' },
    { name: 'Search', text: 'Sort and binary search the counts instead of scanning.' },
  ],
  patterns: [
    { name: 'Feature then compare', text: 'Reduce each word to one number first.' },
    { name: 'Sorted counts', text: 'Binary search gives the number strictly larger.' },
  ],
};
