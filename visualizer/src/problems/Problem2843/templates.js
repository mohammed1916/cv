// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'Check each number',
  templateName: 'problem2843-main',
  title: 'Problem2843',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each number with an even digit count, compare the two halves' },
  ],
  patterns: [
    { name: 'Check each number', text: 'For each number with an even digit count, compare the two halves' },
  ],
};
