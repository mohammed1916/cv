// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a post-order pass: each node asks its children first, then decides whether to keep itself.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1325, title: 'Delete Leaves With a Given Value', relation: 'similar_to', pattern: 'a post-order pass removes a node only after its children have been decided' },
  { number: 563, title: 'Binary Tree Tilt', relation: 'similar_to', pattern: 'each node returns a summary of its subtree to its parent, computed children first' },
  { number: 110, title: 'Balanced Binary Tree', relation: 'variation_of', pattern: 'a subtree reports a value upward, and the parent uses the children values to decide' },
];

export const template = {
  category: 'Binary Tree',
  pattern: 'Post-order decision',
  templateName: 'post-order-prune',
  title: 'Prune a binary tree bottom-up',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different keep rule', text: 'Change the test that keeps a node; only the condition at the return point changes, not the traversal.' },
    { name: 'Return the subtree summary', text: 'Return a count or a sum upward instead of a boolean, and let the parent combine them.' },
    { name: 'Remove by value', text: 'Delete leaves that match a value and then re-check their parents, which is the same post-order loop.' },
  ],
  patterns: [
    { name: 'Children decide first', text: 'A node cannot be judged until its children report, so the recursion visits children before the node itself.' },
    { name: 'Cut where empty', text: 'Setting a child to None removes its whole subtree in one step, because the parent holds the only reference.' },
    { name: 'Stack depth is height', text: 'The recursion uses O(h) space, so a skewed tree costs more stack than a balanced one.' },
  ],
};
