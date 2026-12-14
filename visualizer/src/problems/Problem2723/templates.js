// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Promise',
  pattern: 'Promise.all then sum',
  templateName: 'problem2723-main',
  title: 'Add Two Promises',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Wait for both promises together and add their results.' },
  ],
  patterns: [
    { name: 'Promise.all then sum', text: 'Wait for both promises together and add their results.' },
  ],
};
