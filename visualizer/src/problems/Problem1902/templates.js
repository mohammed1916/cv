// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Insert with parent depth.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Insert with parent depth',
  templateName: 'approach-insert-with-parent-depth',
  title: 'Depth of BST Given Insertion Order',
  similarProblems: [
    { number: 701, title: 'Insert into a Binary Search Tree', relation: 'similar_to', pattern: 'walk down a search tree to find the place' },
    { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'general_pattern', pattern: 'the deepest level reached' },
    { number: 700, title: 'Search in a Binary Search Tree', relation: 'general_pattern', pattern: 'one comparison per level' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Balanced faster', text: 'Use bounds in a sorted structure to find the parent depth in log time.' },
    { name: 'Duplicates', text: 'Decide a side for equal values.' },
    { name: 'Return depth of the last', text: 'Return only the last depth instead of the maximum.' },
  ],
  patterns: [
    { name: 'Walk down', text: 'Compare with each node and go left or right.' },
    { name: 'Depth of the new node', text: 'The new node sits one below its parent.' },
    { name: 'Track the maximum', text: 'Keep the deepest level over all insertions.' },
  ],
};
