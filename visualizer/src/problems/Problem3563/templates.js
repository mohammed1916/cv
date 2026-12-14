// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Interval table',
  templateName: 'problem3563-main',
  title: 'Lexicographically Smallest String After Adjacent Removals',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Mark which substrings can be removed completely, then choose removals from left to right.' },
  ],
  patterns: [
    { name: 'Interval table', text: 'Mark which substrings can be removed completely, then choose removals from left to right.' },
  ],
};
