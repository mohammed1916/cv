// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Sort and two pointers',
  templateName: 'problem2563-main',
  title: 'Count the Number of Fair Pairs',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sort the values and count pairs in the range with two pointers for each bound.' },
  ],
  patterns: [
    { name: 'Sort and two pointers', text: 'Sort the values and count pairs in the range with two pointers for each bound.' },
  ],
};
