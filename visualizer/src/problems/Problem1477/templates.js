import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "find-two-non-overlapping-sub-arrays-each-with-target-sum",
  title: "Find Two Non-overlapping Sub-arrays Each With Target Sum",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find Two Non-overlapping Sub-arrays Each With Target Sum", text: "Scan prefix sums while remembering the shortest target-sum window that ends before each position, then pair each window with the best window before it." }],
};
