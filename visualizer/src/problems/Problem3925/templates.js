// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Copy then reverse append',
  templateName: 'problem3925-main',
  title: 'Concatenate Array With Reverse',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Copy the values in order, then append them again from last to first.' },
  ],
  patterns: [
    { name: 'Copy then reverse append', text: 'Copy the values in order, then append them again from last to first.' },
  ],
};
