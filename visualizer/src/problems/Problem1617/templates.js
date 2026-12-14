import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "count-subtrees-with-max-distance-between-cities",
  title: "Count Subtrees With Max Distance Between Cities",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count Subtrees With Max Distance Between Cities", text: "Enumerate every subset of cities, keep the connected ones, and count each subtree by its largest pairwise distance." }],
};
