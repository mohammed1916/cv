// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'In-order walk',
  templateName: 'problem783-main',
  title: 'Minimum Distance Between BST Nodes',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'An in-order walk visits the values in sorted order, so the closest pair must be adjacent; track the previous value.' },
  ],
  patterns: [
    { name: 'In-order walk', text: 'An in-order walk visits the values in sorted order, so the closest pair must be adjacent; track the previous value.' },
  ],
};
