// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Sort and sweep',
  templateName: 'problem3323-main',
  title: 'Minimize Connected Groups by Inserting Interval',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sort the intervals by start and sweep, merging groups that touch, then check the best place for the added interval.' },
  ],
  patterns: [
    { name: 'Sort and sweep', text: 'Sort the intervals by start and sweep, merging groups that touch, then check the best place for the added interval.' },
  ],
};
