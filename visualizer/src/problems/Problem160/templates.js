// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Linked List',
  pattern: 'Two pointers that switch lists',
  templateName: 'problem160-main',
  title: 'Intersection of Two Linked Lists',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Walk both lists, and when a pointer reaches the end, continue from the other list head. Both pointers then travel the same total distance, so they meet at the shared node, or at null if there is none.' },
  ],
  patterns: [
    { name: 'Two pointers that switch lists', text: 'Walk both lists, and when a pointer reaches the end, continue from the other list head. Both pointers then travel the same total distance, so they meet at the shared node, or at null if there is none.' },
  ],
};
