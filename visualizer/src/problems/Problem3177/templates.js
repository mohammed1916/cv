import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "find-the-maximum-length-of-a-good-subsequence-ii",
  title: "Find the Maximum Length of a Good Subsequence II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find the Maximum Length of a Good Subsequence II", text: "Keep, for each value and change count, the best chain ending there, so each new number only looks up the best values to join." }],
};
