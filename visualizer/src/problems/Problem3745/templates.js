// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Fix the subtracted element',
  templateName: 'problem3745-main',
  title: 'Maximize Expression of Three Elements',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each candidate subtracted value, add the two largest of the remaining values.' },
  ],
  patterns: [
    { name: 'Fix the subtracted element', text: 'For each candidate subtracted value, add the two largest of the remaining values.' },
  ],
};
