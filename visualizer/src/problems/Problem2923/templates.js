// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Row win count',
  templateName: 'problem2923-main',
  title: 'Find Champion I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count the wins in each row and stop at the row whose count is n - 1.' },
  ],
  patterns: [
    { name: 'Row win count', text: 'Count the wins in each row and stop at the row whose count is n - 1.' },
  ],
};
