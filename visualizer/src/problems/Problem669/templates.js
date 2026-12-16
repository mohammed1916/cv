// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Recursive trim by range.
import { python } from './algorithm';

const SIMILAR = [
  { number: 450, title: 'Delete Node in a BST', relation: 'similar_to', pattern: 'removes nodes while keeping the search order' },
  { number: 700, title: 'Search in a Binary Search Tree', relation: 'similar_to', pattern: 'uses the order to pick a side' },
  { number: 701, title: 'Insert into a Binary Search Tree', relation: 'similar_to', pattern: 'recurses by comparing with a node value' },
];

export const template = {
  category: 'BST',
  pattern: 'Recursive trim by range',
  templateName: 'trim-by-range',
  title: 'Trim a Binary Search Tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'One bound', text: 'Trim only one side of the range.' },
    { name: 'Iterative', text: 'Trim with a loop and a pointer instead of recursion.' },
  ],
  patterns: [
    { name: 'Use the order', text: 'A node below low has only too-small values on its left.' },
    { name: 'Return the new root', text: 'Each call returns the root of the trimmed part.' },
  ],
};
