// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Trial division scan',
  templateName: 'problem2523-main',
  title: 'Closest Prime Numbers in Range',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Test each number in the range for primality and keep the closest consecutive pair.' },
  ],
  patterns: [
    { name: 'Trial division scan', text: 'Test each number in the range for primality and keep the closest consecutive pair.' },
  ],
};
