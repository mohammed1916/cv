// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Brute force removal and split count',
  templateName: 'problem4035-main',
  title: 'Maximum Valid Split Positions I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Try each removal, and for each remaining array count the splits whose two sides share the same gcd.' },
  ],
  patterns: [
    { name: 'Brute force removal and split count', text: 'Try each removal, and for each remaining array count the splits whose two sides share the same gcd.' },
  ],
};
