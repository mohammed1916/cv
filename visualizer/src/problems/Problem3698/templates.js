import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "split-array-with-minimum-difference",
  title: "Split Array With Minimum Difference",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Split Array With Minimum Difference", text: "Try each cut, keep only cuts whose left part strictly rises and right part strictly falls, and track the smallest gap between the two sums." }],
};
