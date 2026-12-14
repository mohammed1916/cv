// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'SQL normalise and group',
  templateName: 'problem1543-main',
  title: 'Fix Product Name Format',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Clean the product names, then group by product and month and count the rows.' },
  ],
  patterns: [
    { name: 'SQL normalise and group', text: 'Clean the product names, then group by product and month and count the rows.' },
  ],
};
