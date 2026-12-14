// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Binary Search',
  pattern: 'Spine comparison',
  templateName: 'problem222-main',
  title: 'Count Complete Tree Nodes',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'If the left and right spines have the same height, the subtree is perfect and holds 2^h − 1 nodes. Otherwise recurse into both children.' },
  ],
  patterns: [
    { name: 'Spine comparison', text: 'If the left and right spines have the same height, the subtree is perfect and holds 2^h − 1 nodes. Otherwise recurse into both children.' },
  ],
};
