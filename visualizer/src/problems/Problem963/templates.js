// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Geometry',
  pattern: 'Shared midpoint and diagonal length',
  templateName: 'problem963-main',
  title: 'Minimum Area Rectangle II',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Two diagonals of a rectangle share a midpoint and have equal length; group point pairs by these and check the perpendicular corners.' },
  ],
  patterns: [
    { name: 'Shared midpoint and diagonal length', text: 'Two diagonals of a rectangle share a midpoint and have equal length; group point pairs by these and check the perpendicular corners.' },
  ],
};
