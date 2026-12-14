// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Walk the brackets',
  templateName: 'problem2303-main',
  title: 'Calculate Amount Paid in Taxes',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Apply each rate to the slice of income that falls inside its bracket, then add the results.' },
  ],
  patterns: [
    { name: 'Walk the brackets', text: 'Apply each rate to the slice of income that falls inside its bracket, then add the results.' },
  ],
};
