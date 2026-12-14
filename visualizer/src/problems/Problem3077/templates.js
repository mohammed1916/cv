import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-strength-of-k-disjoint-subarrays",
  title: "Maximum Strength of K Disjoint Subarrays",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum Strength of K Disjoint Subarrays", text: "Scan left to right with two states per subarray count, open or closed, and weight the j-th chosen subarray by its alternating sign and k - j + 1." }],
};
