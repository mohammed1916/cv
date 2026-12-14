// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Monotonic stack',
  templateName: 'problem3523-main',
  title: 'Make Array Non-decreasing',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Keep a stack of merged values and merge while the top is larger than the next.' },
  ],
  patterns: [
    { name: 'Monotonic stack', text: 'Keep a stack of merged values and merge while the top is larger than the next.' },
  ],
};
