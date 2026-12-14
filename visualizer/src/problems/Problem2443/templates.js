// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Try every candidate',
  templateName: 'problem2443-main',
  title: 'Sum of Number and Its Reverse',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Test each x from 0 up to num and compare x plus its reverse with num.' },
  ],
  patterns: [
    { name: 'Try every candidate', text: 'Test each x from 0 up to num and compare x plus its reverse with num.' },
  ],
};
