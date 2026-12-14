// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Digit DP',
  templateName: 'problem3704-main',
  title: 'Count No-Zero Pairs That Sum to N',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Walk the digits of n with carry states, counting valid pairs.' },
  ],
  patterns: [
    { name: 'Digit DP', text: 'Walk the digits of n with carry states, counting valid pairs.' },
  ],
};
