import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "find-the-level-of-tree-with-minimum-sum",
  title: "Find the Level of Tree with Minimum Sum",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find the Level of Tree with Minimum Sum", text: "Sweep the tree one level at a time, summing node values, and keep the earliest level with the smallest total." }],
};
