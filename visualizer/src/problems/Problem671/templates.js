// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Prune at larger values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 230, title: 'Kth Smallest Element in a BST', relation: 'similar_to', pattern: 'finds a value by rank in a tree' },
  { number: 111, title: 'Minimum Depth of Binary Tree', relation: 'similar_to', pattern: 'stops a tree search early' },
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'a plain tree walk' },
];

export const template = {
  category: 'Tree DFS',
  pattern: 'Prune at larger values',
  templateName: 'prune-at-larger-value',
  title: 'Second Minimum Node In a Binary Tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Kth smallest', text: 'Keep a sorted list of the k smallest distinct values.' },
    { name: 'Return minus one', text: 'Return -1 when no second value exists.' },
  ],
  patterns: [
    { name: 'Root is minimum', text: 'The root holds the overall smallest value.' },
    { name: 'Stop below', text: 'A larger value hides everything beneath it, so stop there.' },
  ],
};
