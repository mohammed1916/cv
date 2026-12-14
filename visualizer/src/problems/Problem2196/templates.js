// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a map of nodes built from the descriptions, then the root is found as the node with no parent.
import { python } from './algorithm';

const SIMILAR = [
  { number: 105, title: 'Construct Binary Tree from Preorder and Inorder Traversal', relation: 'similar_to', pattern: 'building a tree from given relations' },
  { number: 1008, title: 'Construct Binary Search Tree from Preorder Traversal', relation: 'similar_to', pattern: 'a tree built from a sequence with a rule' },
  { number: 297, title: 'Serialize and Deserialize Binary Tree', relation: 'similar_to', pattern: 'a tree rebuilt from stored links' },
];

export const template = {
  category: 'Tree',
  pattern: 'Build from parent-child pairs',
  templateName: 'parent-child-tree-build',
  title: 'Create binary tree from descriptions',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Find the root', text: 'The root is the node that never appears as a child.' },
    { name: 'Other direction', text: 'Build from child to parent instead.' },
    { name: 'Validate', text: 'Reject a description with two parents for one node.' },
  ],
  patterns: [
    { name: 'Map from value to node', text: 'A map stores each node the first time it appears.' },
    { name: 'Link children by side', text: 'The description says whether a child is left or right.' },
    { name: 'Root has no parent', text: 'The root is found by elimination after all links are read.' },
  ],
};
