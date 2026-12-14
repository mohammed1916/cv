// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Length per AND value',
  templateName: 'problem3825-main',
  title: 'Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each ending index, keep the longest increasing run for every AND value it can produce.' },
  ],
  patterns: [
    { name: 'Length per AND value', text: 'For each ending index, keep the longest increasing run for every AND value it can produce.' },
  ],
};
