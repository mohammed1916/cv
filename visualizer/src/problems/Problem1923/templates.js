// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Binary search with rolling hash',
  templateName: 'problem1923-main',
  title: 'Longest Common Subpath',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Binary search the length, and check with rolling hashes whether a shared window of that length exists in every route.' },
  ],
  patterns: [
    { name: 'Binary search with rolling hash', text: 'Binary search the length, and check with rolling hashes whether a shared window of that length exists in every route.' },
  ],
};
