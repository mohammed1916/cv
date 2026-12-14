// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Pairwise scan',
  templateName: 'problem4055-main',
  title: 'Count Shadow Pairs II',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Check each pair for middle values strictly between its endpoints.' },
  ],
  patterns: [
    { name: 'Pairwise scan', text: 'Check each pair for middle values strictly between its endpoints.' },
  ],
};
