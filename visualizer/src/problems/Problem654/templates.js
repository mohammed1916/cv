// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Split at the maximum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 998, title: 'Maximum Binary Tree II', relation: 'similar_to', pattern: 'builds on the same maximum tree' },
  { number: 105, title: 'Construct Binary Tree from Preorder and Inorder Traversal', relation: 'similar_to', pattern: 'builds a tree by splitting a range' },
  { number: 108, title: 'Convert Sorted Array to Binary Search Tree', relation: 'similar_to', pattern: 'builds a tree by choosing a root of a range' },
];

export const template = {
  category: 'Tree construction',
  pattern: 'Split at the maximum',
  templateName: 'split-at-maximum',
  title: 'Maximum Binary Tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Stack version', text: 'Build in linear time with a decreasing stack.' },
    { name: 'Minimum root', text: 'Use the smallest value as the root instead.' },
  ],
  patterns: [
    { name: 'Range recursion', text: 'Each call owns a start and an end of the list.' },
    { name: 'Root is the maximum', text: 'The largest value of the range is the root of that part.' },
  ],
};
