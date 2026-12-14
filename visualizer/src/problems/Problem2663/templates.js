// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Greedy from the right',
  templateName: 'problem2663-main',
  title: 'Lexicographically Smallest Beautiful String',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Increment the rightmost position that can change without repetition, and fill the rest with the smallest valid letters.' },
  ],
  patterns: [
    { name: 'Greedy from the right', text: 'Increment the rightmost position that can change without repetition, and fill the rest with the smallest valid letters.' },
  ],
};
