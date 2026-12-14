// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Recursive filter',
  templateName: 'problem2823-main',
  title: 'Deep Object Filter',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Filter each child, keep it when something remains, and rebuild the container.' },
  ],
  patterns: [
    { name: 'Recursive filter', text: 'Filter each child, keep it when something remains, and rebuild the container.' },
  ],
};
