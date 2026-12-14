// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Count by digit counts',
  templateName: 'problem3343-main',
  title: 'Count Number of Balanced Permutations',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Choose how many of each digit go to the even positions, then count arrangements with combinatorics.' },
  ],
  patterns: [
    { name: 'Count by digit counts', text: 'Choose how many of each digit go to the even positions, then count arrangements with combinatorics.' },
  ],
};
