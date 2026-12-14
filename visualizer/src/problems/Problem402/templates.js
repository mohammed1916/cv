// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Monotonic stack with greedy pops',
  templateName: 'problem402-main',
  title: 'Remove K Digits',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'While a removal remains and the top digit is larger than the current digit, pop it. Digits left on the stack are non-decreasing, so any leftover removals come off the end.' },
  ],
  patterns: [
    { name: 'Monotonic stack with greedy pops', text: 'While a removal remains and the top digit is larger than the current digit, pop it. Digits left on the stack are non-decreasing, so any leftover removals come off the end.' },
  ],
};
