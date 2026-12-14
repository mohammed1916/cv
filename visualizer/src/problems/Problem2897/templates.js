import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "apply-operations-on-array-to-maximize-sum-of-squares",
  title: "Apply Operations on Array to Maximize Sum of Squares",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Apply Operations on Array to Maximize Sum of Squares", text: "Each bit can be moved between positions freely, so pack the bits into k numbers greedily, one bit column at a time." }],
};
