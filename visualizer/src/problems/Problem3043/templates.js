// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Hash set of prefixes',
  templateName: 'problem3043-main',
  title: 'Find the Length of the Longest Common Prefix',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Store every decimal prefix of the first array in a set, then check the prefixes of the second array.' },
  ],
  patterns: [
    { name: 'Hash set of prefixes', text: 'Store every decimal prefix of the first array in a set, then check the prefixes of the second array.' },
  ],
};
