// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Fix the start and grow the end',
  templateName: 'problem2763-main',
  title: 'Sum of Imbalance Numbers of All Subarrays',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each start, extend the end one element at a time, tracking which values have been seen and how many adjacent gaps exist.' },
  ],
  patterns: [
    { name: 'Fix the start and grow the end', text: 'For each start, extend the end one element at a time, tracking which values have been seen and how many adjacent gaps exist.' },
  ],
};
