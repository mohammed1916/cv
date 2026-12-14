// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a recursive split on the root value that returns two roots.
import { python } from './algorithm';

const SIMILAR = [
  { number: 450, title: 'Delete Node in a BST', relation: 'similar_to', pattern: 'recursive rewiring of child pointers' },
  { number: 701, title: 'Insert into a Binary Search Tree', relation: 'similar_to', pattern: 'a comparison that sends a value down one side' },
  { number: 669, title: 'Trim a Binary Search Tree', relation: 'variation_of', pattern: 'removing nodes outside a range with the same comparison' },
];

export const template = {
  category: 'Binary tree',
  pattern: 'Recursive split by threshold',
  templateName: 'recursive-split-bst',
  title: 'Split BST',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Split by range', text: 'Split by two bounds instead of one value.' },
    { name: 'Iterative version', text: 'Walk down with a pointer to the slot being replaced.' },
    { name: 'Keep values only', text: 'Return the values instead of the two trees.' },
  ],
  patterns: [
    { name: 'Compare with the root', text: 'Nodes at or below the target go to the small tree, the others to the large tree.' },
    { name: 'Recurse on one side', text: 'Only the child that crosses the target needs to be split again.' },
    { name: 'Return both halves', text: 'Each call returns the two new roots for its subtree.' },
  ],
};
