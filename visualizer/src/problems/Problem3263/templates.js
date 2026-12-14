// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Linked List',
  pattern: 'Walk to the head, then forward',
  templateName: 'problem3263-main',
  title: 'Convert Doubly Linked List to Array I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Follow the previous pointers back to the head, then follow the next pointers to collect the values.' },
  ],
  patterns: [
    { name: 'Walk to the head, then forward', text: 'Follow the previous pointers back to the head, then follow the next pointers to collect the values.' },
  ],
};
