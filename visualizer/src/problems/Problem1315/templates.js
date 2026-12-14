// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks the tree depth-first and carries each node's parent and grandparent down the recursion.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1448, title: 'Count Good Nodes in Binary Tree', relation: 'similar_to', pattern: 'carries a value from the ancestors down the walk' },
  { number: 437, title: 'Path Sum III', relation: 'similar_to', pattern: 'passes information from ancestors to descendants during a walk' },
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'a depth-first walk that returns a value for each subtree' },
];

export const template = {
  category: 'Trees',
  pattern: 'Depth-first with parent links',
  templateName: 'tree-dfs-carry-ancestors',
  title: 'Sum of nodes with even-valued grandparent',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Odd grandparent', text: 'Flip the parity test on the grandparent value.' },
    { name: 'Great-grandparent', text: 'Carry one more ancestor down the walk; the pattern extends by one level.' },
    { name: 'Breadth-first', text: 'Store the parent with each queued node in a breadth-first walk.' },
  ],
  patterns: [
    { name: 'Carry ancestors down', text: 'Passing the parent and grandparent into the recursion gives each node what it needs.' },
    { name: 'Add when the condition holds', text: 'A node adds its value when its grandparent passes the test.' },
    { name: 'Each node once', text: 'The walk visits each node once, so the work is linear.' },
  ],
};
