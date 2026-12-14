// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'Two-pointer match',
  templateName: 'problem1023-main',
  title: 'Problem1023',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Walk the query and pattern together; a lowercase letter in the query is skipped unless it matches, and capitals must match exactly.' },
  ],
  patterns: [
    { name: 'Two-pointer match', text: 'Walk the query and pattern together; a lowercase letter in the query is skipped unless it matches, and capitals must match exactly.' },
  ],
};
