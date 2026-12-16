import { python } from './algorithm';

// Template for the bottom-up tree pass: each node reports the largest value in its subtree,
// and a node counts when its own value already equals that largest value.
export const template = {
  category: 'Tree',
  pattern: 'Bottom-up subtree maximum',
  templateName: 'count-dominant-nodes-in-a-binary-tree',
  title: 'Count Dominant Nodes in a Binary Tree',
  similarProblems: [
    { number: '104', title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'Post-order: each node combines its children\'s answers into one value.' },
    { number: '543', title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'Each node returns one value upward and records a second quantity while it does so.' },
    { number: '124', title: 'Binary Tree Maximum Path Sum', relation: 'variation_of', pattern: 'Bottom-up maximum over children, with the best value kept at each node.' },
  ],
  code: python,
  commonChanges: [
    { name: 'Dominance rule', text: 'If a node counts when its value is at least the subtree maximum, use >= instead of ==; the two agree when values are unique to the subtree.' },
    { name: 'Aggregate', text: 'Replace the maximum with a minimum to count nodes that hold the smallest value in their subtree.' },
    { name: 'Empty subtree', text: 'Return a sentinel (for example negative infinity) for a missing child so it never wins the comparison.' },
  ],
  patterns: [
    { name: 'Post-order walk', text: 'Visit both children before the node, so each subtree maximum is ready when the parent is checked.' },
    { name: 'Count on the way up', text: 'Add one to the running count whenever a node equals the maximum of its own subtree.' },
  ],
};
