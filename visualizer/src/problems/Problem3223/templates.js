// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Hash Table',
  pattern: 'Parity of letter counts',
  templateName: 'problem3223-main',
  title: 'Minimum Length of String After Operations',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Each operation removes two copies of a letter, so odd counts leave one copy and even counts leave two.' },
  ],
  patterns: [
    { name: 'Parity of letter counts', text: 'Each operation removes two copies of a letter, so odd counts leave one copy and even counts leave two.' },
  ],
};
