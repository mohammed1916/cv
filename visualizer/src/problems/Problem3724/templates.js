// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Sort and prefix sums',
  templateName: 'problem3724-main',
  title: 'Minimum Operations to Transform Array',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sort the values and use prefix sums to evaluate candidate targets.' },
  ],
  patterns: [
    { name: 'Sort and prefix sums', text: 'Sort the values and use prefix sums to evaluate candidate targets.' },
  ],
};
