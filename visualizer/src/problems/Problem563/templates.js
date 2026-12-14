// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Post-order DFS returning subtree sums',
  templateName: 'problem563-main',
  title: 'Binary Tree Tilt',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Each call returns its subtree sum, so a parent can compute its tilt from its children without rescanning the subtrees.' },
  ],
  patterns: [
    { name: 'Post-order DFS returning subtree sums', text: 'Each call returns its subtree sum, so a parent can compute its tilt from its children without rescanning the subtrees.' },
  ],
};
