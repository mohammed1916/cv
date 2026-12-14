// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'Iterative in-order walk',
  templateName: 'problem99-main',
  title: 'Recover Binary Search Tree',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'In-order values of a valid BST are increasing. The first and last out-of-order nodes are the two swapped nodes, so swap their values.' },
  ],
  patterns: [
    { name: 'Iterative in-order walk', text: 'In-order values of a valid BST are increasing. The first and last out-of-order nodes are the two swapped nodes, so swap their values.' },
  ],
};
