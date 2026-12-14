// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Hash counts while scanning',
  templateName: 'problem3583-main',
  title: 'Count Special Triplets',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Keep counts of values seen to the left and to the right of each middle position, then multiply matching counts.' },
  ],
  patterns: [
    { name: 'Hash counts while scanning', text: 'Keep counts of values seen to the left and to the right of each middle position, then multiply matching counts.' },
  ],
};
