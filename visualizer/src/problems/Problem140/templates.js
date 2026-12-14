// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Backtracking',
  pattern: 'Memoized backtracking',
  templateName: 'problem140-main',
  title: 'Word Break II',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Store the sentences for each suffix and reuse them.' },
  ],
  patterns: [
    { name: 'Memoized backtracking', text: 'Store the sentences for each suffix and reuse them.' },
  ],
};
