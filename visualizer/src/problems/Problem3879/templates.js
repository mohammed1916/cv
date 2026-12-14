import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "maximum-distinct-path-sum-in-a-binary-tree",
  title: "Maximum Distinct Path Sum in a Binary Tree",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum Distinct Path Sum in a Binary Tree", text: "Grow simple paths from every node, refuse any path that repeats a value, and keep the largest sum." }],
};
