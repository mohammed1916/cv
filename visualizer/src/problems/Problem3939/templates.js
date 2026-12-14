import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Graph",
  pattern: "Graph approach",
  templateName: "count-non-adjacent-subsets-in-a-rooted-tree",
  title: "Count Non Adjacent Subsets in a Rooted Tree",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count Non Adjacent Subsets in a Rooted Tree", text: "Process the tree bottom-up, tracking for each node the subset counts by sum modulo k with and without the node picked." }],
};
