// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Sort then take distinct',
  templateName: 'problem3684-main',
  title: 'Maximize Sum of At Most K Distinct Elements',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sort the values in descending order and take distinct ones until k are chosen.' },
  ],
  patterns: [
    { name: 'Sort then take distinct', text: 'Sort the values in descending order and take distinct ones until k are chosen.' },
  ],
};
