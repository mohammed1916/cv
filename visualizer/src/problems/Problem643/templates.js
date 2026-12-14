// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'Fixed sliding window',
  templateName: 'problem643-main',
  title: 'Problem643',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Slide a window of length k, adding the entering value and removing the leaving one.' },
  ],
  patterns: [
    { name: 'Fixed sliding window', text: 'Slide a window of length k, adding the entering value and removing the leaving one.' },
  ],
};
