// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Run-length scan',
  templateName: 'problem3163-main',
  title: 'String Compression III',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Read runs left to right, write each letter with its count, and cut the run at nine.' },
  ],
  patterns: [
    { name: 'Run-length scan', text: 'Read runs left to right, write each letter with its count, and cut the run at nine.' },
  ],
};
