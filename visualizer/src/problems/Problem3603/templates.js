// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Row-order DP',
  templateName: 'problem3603-main',
  title: 'Minimum Cost Path with Alternating Directions II',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Process cells in row order, keeping the cheaper of the two incoming moves plus the cell' },
  ],
  patterns: [
    { name: 'Row-order DP', text: 'Process cells in row order, keeping the cheaper of the two incoming moves plus the cell' },
  ],
};
