// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Stack then group',
  templateName: 'problem1783-main',
  title: 'Grand Slam Titles',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Stack the four winner columns, count each player, and keep those with more than one title.' },
  ],
  patterns: [
    { name: 'Stack then group', text: 'Stack the four winner columns, count each player, and keep those with more than one title.' },
  ],
};
