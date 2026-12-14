// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Count each row',
  templateName: 'problem2643-main',
  title: 'Row With Maximum Ones',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count the ones in each row and keep the first row with the highest count.' },
  ],
  patterns: [
    { name: 'Count each row', text: 'Count the ones in each row and keep the first row with the highest count.' },
  ],
};
