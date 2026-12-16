// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'visit the tree one level at a time' },
  { number: 637, title: 'Average of Levels in Binary Tree', relation: 'similar_to', pattern: 'one summary per level' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'general_pattern', pattern: 'min heap of size k' },
];

export const template = {
  category: 'Graph',
  pattern: 'Level sums with a size-k min heap',
  templateName: 'problem2583-main',
  title: 'Kth Largest Sum in a Binary Tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Smallest level', text: 'Keep a max heap of size k if you want the kth smallest sum.' },
    { name: 'Fewer than k levels', text: 'If the tree has fewer than k levels, return -1.' },
  ],
  patterns: [
    { name: 'Level sums', text: 'Add the node values level by level.' },
    { name: 'Bounded heap', text: 'Keep only the k largest sums in a min heap and read its top.' },
  ],
};
