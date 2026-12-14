// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Binary lifting',
  templateName: 'problem1483-main',
  title: 'Kth Ancestor of a Tree Node',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Store jump tables of powers of two and apply one jump for each set bit of k.' },
  ],
  patterns: [
    { name: 'Binary lifting', text: 'Store jump tables of powers of two and apply one jump for each set bit of k.' },
  ],
};
