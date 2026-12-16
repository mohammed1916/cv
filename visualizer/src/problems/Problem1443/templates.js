// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Post-order edge count.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Post-order edge count',
  templateName: 'problem1443-main',
  title: 'Minimum Time to Collect All Apples in a Tree',
  similarProblems: [
    { number: 979, title: 'Distribute Coins in Binary Tree', relation: 'general_pattern', pattern: 'each edge is charged by what its subtree needs' },
    { number: 1376, title: 'Time Needed to Inform All Employees', relation: 'general_pattern', pattern: 'depth-first walk over a rooted tree with a cost per edge' },
    { number: 543, title: 'Diameter of Binary Tree', relation: 'general_pattern', pattern: 'post-order pass returning a value from every subtree' },
  ],
  code: python,
  commonChanges: [
    { name: 'One-way trip', text: 'If the walk need not return, subtract the longest root-to-apple path from the doubled total.' },
    { name: 'Edge weights', text: 'Replace the fixed cost of two with twice the weight of each edge.' },
    { name: 'Different start', text: 'Root the tree at the new start vertex before running the same pass.' },
  ],
  patterns: [
    { name: 'Subtree needs a visit', text: 'A subtree is worth entering only when it, or something under it, holds an apple.' },
    { name: 'Charge on the way up', text: 'Add the edge cost after the child returns, once you know the child needs a visit.' },
    { name: 'Parent guard', text: 'Skip the parent when walking the neighbours so the pass never loops back.' },
  ],
};
