// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Stream',
  pattern: 'Sliding window compare',
  templateName: 'problem3023-main',
  title: 'Find Pattern in Infinite Stream I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Keep the last window of bits and compare it with the pattern at each new bit.' },
  ],
  patterns: [
    { name: 'Sliding window compare', text: 'Keep the last window of bits and compare it with the pattern at each new bit.' },
  ],
};
