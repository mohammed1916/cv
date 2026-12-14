// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'Run-length DP',
  templateName: 'problem1223-main',
  title: 'Problem1223',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Track counts by last face and current run length, and extend or switch faces each roll.' },
  ],
  patterns: [
    { name: 'Run-length DP', text: 'Track counts by last face and current run length, and extend or switch faces each roll.' },
  ],
};
