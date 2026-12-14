// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Sliding window with last positions',
  templateName: 'problem2743-main',
  title: 'Count Substrings Without Repeating Character',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Move the left edge past any repeated character and add the window length at each step.' },
  ],
  patterns: [
    { name: 'Sliding window with last positions', text: 'Move the left edge past any repeated character and add the window length at each step.' },
  ],
};
