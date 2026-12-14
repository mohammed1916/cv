// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Single scan with wraparound',
  templateName: 'problem3423-main',
  title: 'Maximum Difference Between Adjacent Elements in a Circular Array',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Compare each value with its right neighbour, and the last value with the first.' },
  ],
  patterns: [
    { name: 'Single scan with wraparound', text: 'Compare each value with its right neighbour, and the last value with the first.' },
  ],
};
