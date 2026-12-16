// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'region sizes around a node' },
  { number: 1448, title: 'Count Good Nodes in Binary Tree', relation: 'similar_to', pattern: 'region sizes around a node' },
  { number: 222, title: 'Count Complete Tree Nodes', relation: 'similar_to', pattern: 'region sizes around a node' },
];

export const template = {
  category: 'Tree',
  pattern: 'Region sizes around a node',
  templateName: 'tree-region-sizes',
  title: 'Binary Tree Coloring Game',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Region count', text: 'The pick splits the tree into at most three parts; count each with a subtree-size function.' },
    { name: 'Win rule', text: 'Change the half-the-nodes threshold for other game variants.' },
  ],
  patterns: [
    { name: 'Subtree size recursion', text: 'Return the size of each subtree while visiting.' },
    { name: 'Complement region', text: 'The part above x is total minus x\'s subtree size.' },
  ],
};
