// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree walk that stops at the first leaf it reaches, so the answer is the shortest route to a leaf.
import { python } from './algorithm';

const SIMILAR = [
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'variation_of', pattern: 'the same walk, but the longest route is kept instead of the shortest' },
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'a level-by-level search that stops at the first level meeting a condition' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'combines the depths of two children at each node, as this template does' },
];

export const template = {
  category: 'Trees',
  pattern: 'Shortest route to a leaf',
  templateName: 'tree-shortest-leaf-route',
  title: 'Minimum depth of binary tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Longest route', text: 'Return one more than the deeper child instead of the shallower one; the leaf test stays the same.' },
    { name: 'Level search', text: 'Replace the recursion with a queue of nodes by level; stop at the first level that holds a leaf.' },
    { name: 'Single child', text: 'A node with one child must follow that child, because a missing child is not a leaf.' },
  ],
  patterns: [
    { name: 'Leaf ends a route', text: 'Only a node with no children ends a route, so missing children never count as the answer.' },
    { name: 'Compare the children', text: 'Each node takes one more than its shallower complete child.' },
    { name: 'Visit each node once', text: 'Every node is visited at most once, so the walk is linear in the number of nodes.' },
  ],
};
