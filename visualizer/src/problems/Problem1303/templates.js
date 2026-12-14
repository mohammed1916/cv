// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Count per team, then join',
  templateName: 'problem1303-main',
  title: 'Find the Team Size',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count the employees in each team once, then look up that count for every employee.' },
  ],
  patterns: [
    { name: 'Count per team, then join', text: 'Count the employees in each team once, then look up that count for every employee.' },
  ],
};
