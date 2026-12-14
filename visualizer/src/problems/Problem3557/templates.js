import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "find-maximum-number-of-non-intersecting-substrings",
  title: "Find Maximum Number of Non Intersecting Substrings",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find Maximum Number of Non Intersecting Substrings", text: "A prefix DP picks the best number of non-overlapping substrings that are at least four letters long and share their first and last letter." }],
};
