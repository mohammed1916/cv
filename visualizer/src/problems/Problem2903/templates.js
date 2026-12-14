// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Check all index pairs',
  templateName: 'problem2903-main',
  title: 'Find Indices With Index and Value Difference I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Test each pair of indexes against both thresholds.' },
  ],
  patterns: [
    { name: 'Check all index pairs', text: 'Test each pair of indexes against both thresholds.' },
  ],
};
