// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a controlled in-order walk: a stack holds the pending left spine, and each next() pops one node.
import { python } from './algorithm';

const SIMILAR = [
  { number: 230, title: 'Kth Smallest Element in a BST', relation: 'variation_of', pattern: 'the same in-order walk, stopped after k nodes' },
  { number: 94, title: 'Binary Tree Inorder Traversal', relation: 'similar_to', pattern: 'the in-order visit order that the iterator produces one value at a time' },
  { number: 285, title: 'Inorder Successor in BST', relation: 'similar_to', pattern: 'find the next value in in-order order from a given node' },
];

export const template = {
  category: 'Tree',
  pattern: 'Controlled in-order stack',
  templateName: 'bst-iterator-stack',
  title: 'Binary search tree iterator',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Reverse order', text: 'Push the right spine instead of the left, and the same iterator yields values in descending order.' },
    { name: 'Two-direction iterator', text: 'Keep a second stack for the reverse walk so next and before can both be called.' },
    { name: 'Memory limit', text: 'The stack is already O(h); a Morris-style walk trades extra pointer changes for O(1) extra space.' },
  ],
  patterns: [
    { name: 'Spine on the stack', text: 'Pushing the left spine up front means the smallest pending node is always on top.' },
    { name: 'Refill from the right', text: 'After a pop, the left spine of its right child is pushed so the next smallest is ready.' },
    { name: 'Amortised cost', text: 'Each node is pushed once and popped once, so the total work over all calls is linear in the number of nodes.' },
  ],
};
