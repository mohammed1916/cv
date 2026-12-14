// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'Monotonic stack',
  templateName: 'problem1063-main',
  title: 'Problem1063',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each index, count how far it stays the smallest to its right, using a stack of increasing values.' },
  ],
  patterns: [
    { name: 'Monotonic stack', text: 'For each index, count how far it stays the smallest to its right, using a stack of increasing values.' },
  ],
};
