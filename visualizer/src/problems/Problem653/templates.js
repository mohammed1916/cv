// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: In-order list then two pointers.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'finds two values with a target sum' },
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'similar_to', pattern: 'moves two pointers on sorted values' },
  { number: 173, title: 'Binary Search Tree Iterator', relation: 'similar_to', pattern: 'walks a search tree in order' },
];

export const template = {
  category: 'BST',
  pattern: 'In-order list then two pointers',
  templateName: 'inorder-two-pointers',
  title: 'Two Sum IV - Input is a BST',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Hash set', text: 'Look up the partner in a set while walking the tree.' },
    { name: 'Iterators', text: 'Use two in-order iterators for constant extra space.' },
  ],
  patterns: [
    { name: 'In-order is sorted', text: 'A search tree read in order gives sorted values.' },
    { name: 'Two pointers', text: 'Move the smaller or larger end by comparing the sum with k.' },
  ],
};
