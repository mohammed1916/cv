// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the reverse in-order walk: visit the larger values first and keep a running sum, so each node stores the sum of values at least as large as itself.
import { python } from './algorithm';

const SIMILAR = [
  { number: 538, title: 'Convert BST to Greater Tree', relation: 'variation_of', pattern: 'the same reverse in-order running sum, with the tree rewritten in the same way' },
  { number: 230, title: 'Kth Smallest Element in a BST', relation: 'similar_to', pattern: 'in-order traversal of a binary search tree visits values in sorted order, so the walk direction decides the answer' },
  { number: 98, title: 'Validate Binary Search Tree', relation: 'similar_to', pattern: 'walk the tree in order and check that each value is larger than the one before it' },
];

export const template = {
  category: 'Tree',
  pattern: 'Reverse in-order traversal',
  templateName: 'reverse-inorder-running-sum',
  title: 'Binary search tree to greater sum tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Direction of the walk', text: 'Visiting the right subtree first is what makes every larger value already counted when a node is reached.' },
    { name: 'Where the total is written', text: 'The running sum is written into the node as it is visited, so the tree is changed in place with no extra array.' },
    { name: 'Empty tree', text: 'With no root the walk returns at once and there is nothing to rewrite.' },
  ],
  patterns: [
    { name: 'Visit the largest first', text: 'A reverse in-order walk meets values from largest to smallest, so a single running total answers every node.' },
    { name: 'One accumulator', text: 'Only the running sum is carried between visits, which keeps the extra space to the recursion depth.' },
    { name: 'Rewrite on the way', text: 'Each node is updated the moment it is visited, so no second pass is needed.' },
  ],
};
