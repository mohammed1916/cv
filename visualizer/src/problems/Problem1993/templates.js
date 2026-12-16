// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check the ancestor path and descendants for each operation.
import { python } from './algorithm';

const SIMILAR = [
  { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: 'similar_to', pattern: "ancestor paths" },
  { number: 235, title: "Lowest Common Ancestor of a Binary Search Tree", relation: 'similar_to', pattern: "tree navigation" },
];

export const template = {
  category: "Tree design",
  pattern: "Ancestor and descendant checks",
  templateName: "tree-lock-design",
  title: "Locking tree operations",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other rules", text: "Change which locks block an operation." },
    { name: "Cache", text: "Store counts of locked descendants." },
  ],
  patterns: [
    { name: "Walk up", text: "Check every ancestor." },
    { name: "Walk down", text: "Visit every descendant." },
  ],
};
