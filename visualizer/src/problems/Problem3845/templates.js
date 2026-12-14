// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Extend windows with early stop',
  templateName: 'problem3845-main',
  title: 'Maximum Subarray XOR with Bounded Range',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'From each start, extend the window while max minus min stays within k, recording the largest running XOR.' },
  ],
  patterns: [
    { name: 'Extend windows with early stop', text: 'From each start, extend the window while max minus min stays within k, recording the largest running XOR.' },
  ],
};
