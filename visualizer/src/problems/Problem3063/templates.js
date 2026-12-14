// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Linked List',
  pattern: 'Count then build',
  templateName: 'problem3063-main',
  title: 'Linked List Frequency',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count the frequency of each value and create a list node for each distinct value with its frequency.' },
  ],
  patterns: [
    { name: 'Count then build', text: 'Count the frequency of each value and create a list node for each distinct value with its frequency.' },
  ],
};
