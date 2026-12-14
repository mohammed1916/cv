// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Compare each pair of ends',
  templateName: 'problem2863-main',
  title: 'Maximum Length of Semi-Decreasing Subarrays',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each left end, look for the farthest right end with a smaller value.' },
  ],
  patterns: [
    { name: 'Compare each pair of ends', text: 'For each left end, look for the farthest right end with a smaller value.' },
  ],
};
