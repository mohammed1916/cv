// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Greedy cut with one-change search',
  templateName: 'problem3003-main',
  title: 'Maximize the Number of Partitions After Operations',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Scan greedily cutting when a piece would exceed k distinct letters, and try the single change that gives the most cuts.' },
  ],
  patterns: [
    { name: 'Greedy cut with one-change search', text: 'Scan greedily cutting when a piece would exceed k distinct letters, and try the single change that gives the most cuts.' },
  ],
};
