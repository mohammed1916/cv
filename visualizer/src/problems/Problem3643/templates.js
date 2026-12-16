// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Swap rows in the window',
  templateName: 'problem3643-main',
  title: 'Flip Square Submatrix Vertically',
  similarProblems: [
    { number: 48, title: 'Rotate Image', relation: 'similar_to', pattern: 'swap rows in place' },
    { number: 832, title: 'Flipping an Image', relation: 'similar_to', pattern: 'reverse rows' },
  ],
  code: python,
  commonChanges: [
    { name: 'Horizontal flip', text: 'Reverse each row instead.' },
    { name: 'Rectangle', text: 'The same swap works for a rectangle.' },
    { name: 'Copy', text: 'Copy rows to avoid in-place bugs.' },
  ],
  patterns: [
    { name: 'Swap rows in the window', text: 'Swap the rows of the square block from the top and bottom in turn.' },
  ],
};
