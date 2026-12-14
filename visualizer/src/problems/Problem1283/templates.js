// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Binary search on divisor',
  templateName: 'problem1283-main',
  title: 'Find the Smallest Divisor Given a Threshold',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Test a guessed divisor by summing ceilings, and narrow the range by binary search.' },
  ],
  patterns: [
    { name: 'Binary search on divisor', text: 'Test a guessed divisor by summing ceilings, and narrow the range by binary search.' },
  ],
};
