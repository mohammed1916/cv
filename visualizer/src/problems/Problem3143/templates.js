// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Grow the square by distance rings',
  templateName: 'problem3143-main',
  title: 'Maximum Points Inside the Square',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sort points by distance, then take whole rings of equal distance while the square stays valid.' },
  ],
  patterns: [
    { name: 'Grow the square by distance rings', text: 'Sort points by distance, then take whole rings of equal distance while the square stays valid.' },
  ],
};
