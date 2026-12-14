// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Reverse each block',
  templateName: 'problem3865-main',
  title: 'Reverse K Subarrays',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Split the array into equal blocks and reverse each one.' },
  ],
  patterns: [
    { name: 'Reverse each block', text: 'Split the array into equal blocks and reverse each one.' },
  ],
};
