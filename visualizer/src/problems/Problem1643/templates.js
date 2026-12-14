// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Choose letter by letter',
  templateName: 'problem1643-main',
  title: 'Kth Smallest Instructions',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'At each step count the completions that start with each move, and pick the move that contains the k-th path.' },
  ],
  patterns: [
    { name: 'Choose letter by letter', text: 'At each step count the completions that start with each move, and pick the move that contains the k-th path.' },
  ],
};
