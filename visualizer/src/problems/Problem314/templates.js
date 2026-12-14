// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template labels each node with a column key, walks the tree level by level, and groups the values by column.
import { python } from './algorithm';

const SIMILAR = [
  { number: 987, title: 'Vertical Order Traversal of a Binary Tree', relation: 'variation_of', pattern: 'the same column keys, with ties at one row ordered by value' },
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'a breadth-first walk that keeps the order in which nodes are visited' },
  { number: 199, title: 'Binary Tree Right Side View', relation: 'similar_to', pattern: 'keeps one node from each level, using the same level walk' },
];

export const template = {
  category: 'Trees',
  pattern: 'Column keys with level order',
  templateName: 'tree-column-keys-level-order',
  title: 'Binary tree vertical order traversal',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sorted columns', text: 'Sort the column keys at the end instead of walking from the leftmost column each time.' },
    { name: 'Same row, same column', text: 'Sort the values in a column by value as well as by row when two nodes share a row.' },
    { name: 'Depth-first', text: 'Record each node with its column and depth, then sort by both, which gives the same grouping.' },
  ],
  patterns: [
    { name: 'Coordinates for each node', text: 'A node is placed by its column, so the tree shape becomes a sorted list of groups.' },
    { name: 'Breadth-first keeps order', text: 'Breadth-first visits top to bottom, so each column already lists its values in order.' },
    { name: 'Group by key', text: 'Grouping by a key is a dictionary of lists, which is the same step in any tree that has a key per node.' },
  ],
};
