// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'Greedy by largest',
  templateName: 'problem1403-main',
  title: 'Problem1403',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sort descending and take numbers until the taken sum is larger than the rest.' },
  ],
  patterns: [
    { name: 'Greedy by largest', text: 'Sort descending and take numbers until the taken sum is larger than the rest.' },
  ],
};
