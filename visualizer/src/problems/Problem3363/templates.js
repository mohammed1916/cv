// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Path enumeration',
  templateName: 'problem3363-main',
  title: 'Find the Maximum Number of Fruits Collected',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Enumerate the paths of each child and combine them, keeping the largest total without double counting.' },
  ],
  patterns: [
    { name: 'Path enumeration', text: 'Enumerate the paths of each child and combine them, keeping the largest total without double counting.' },
  ],
};
