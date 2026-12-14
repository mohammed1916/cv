// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'Sliding window sum',
  templateName: 'problem1343-main',
  title: 'Problem1343',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Slide one window, adding the new value and removing the old one.' },
  ],
  patterns: [
    { name: 'Sliding window sum', text: 'Slide one window, adding the new value and removing the old one.' },
  ],
};
