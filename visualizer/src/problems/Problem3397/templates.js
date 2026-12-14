import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "maximum-number-of-distinct-elements-after-operations",
  title: "Maximum Number of Distinct Elements After Operations",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum Number of Distinct Elements After Operations", text: "Sort the values and give each one the smallest new value within k that is above the previous assignment." }],
};
