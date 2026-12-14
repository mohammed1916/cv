// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Compare every window',
  templateName: 'problem3403-main',
  title: 'Find the Lexicographically Largest String From the Box I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Compare the candidate windows of the word and keep the largest.' },
  ],
  patterns: [
    { name: 'Compare every window', text: 'Compare the candidate windows of the word and keep the largest.' },
  ],
};
