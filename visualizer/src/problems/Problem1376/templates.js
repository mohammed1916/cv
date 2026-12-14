// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a depth-first walk that adds each manager time down the tree and keeps the largest total.
import { python } from './algorithm';

const SIMILAR = [
  { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'a tree walk that finds a deep node' },
  { number: 1123, title: 'Lowest Common Ancestor of Deepest Leaves', relation: 'similar_to', pattern: 'a tree walk that reports depth' },
  { number: 111, title: 'Minimum Depth of Binary Tree', relation: 'similar_to', pattern: 'a depth-first walk over children' },
];

export const template = {
  category: 'Tree',
  pattern: 'Longest path from the root',
  templateName: 'tree-longest-path',
  title: 'Time needed to inform all employees',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Build the tree first', text: 'Store the children of each manager in a list before the walk.' },
    { name: 'Breadth first', text: 'Use a queue of managers to visit level by level.' },
    { name: 'Other delay rule', text: 'Change how a manager passes the time to the children.' },
  ],
  patterns: [
    { name: 'Time adds down the tree', text: 'Each employee gets the manager time plus the time of the manager.' },
    { name: 'Maximum over leaves', text: 'The answer is the largest time over all employees.' },
    { name: 'Visit each node once', text: 'Each employee is visited once.' },
  ],
};
