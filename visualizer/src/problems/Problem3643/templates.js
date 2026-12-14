// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Swap rows in the window',
  templateName: 'problem3643-main',
  title: 'Flip Square Submatrix Vertically',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Swap the rows of the square block from the top and bottom in turn.' },
  ],
  patterns: [
    { name: 'Swap rows in the window', text: 'Swap the rows of the square block from the top and bottom in turn.' },
  ],
};
