// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Hash Table',
  pattern: 'Try removing each letter',
  templateName: 'problem2423-main',
  title: 'Remove Letter To Equalize Frequency',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Remove one occurrence of each letter in turn and test whether all remaining counts match.' },
  ],
  patterns: [
    { name: 'Try removing each letter', text: 'Remove one occurrence of each letter in turn and test whether all remaining counts match.' },
  ],
};
