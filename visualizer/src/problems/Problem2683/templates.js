// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'XOR of all values',
  templateName: 'problem2683-main',
  title: 'Neighboring Bitwise XOR',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'The answer exists exactly when the XOR of the derived array is zero.' },
  ],
  patterns: [
    { name: 'XOR of all values', text: 'The answer exists exactly when the XOR of the derived array is zero.' },
  ],
};
