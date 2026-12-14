// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Running penalty',
  templateName: 'problem2483-main',
  title: 'Minimum Penalty for a Shop',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Start from closing at hour 0 and update the penalty as each hour passes, keeping the lowest value.' },
  ],
  patterns: [
    { name: 'Running penalty', text: 'Start from closing at hour 0 and update the penalty as each hour passes, keeping the lowest value.' },
  ],
};
