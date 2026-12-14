import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "minimize-the-maximum-adjacent-element-difference",
  title: "Minimize the Maximum Adjacent Element Difference",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimize the Maximum Adjacent Element Difference", text: "Some array entries are missing and marked -1. Pick one pair of positive integers, fill each gap with either of them, and return the smallest achievable value for the largest absolute difference between neighbors." }],
};
