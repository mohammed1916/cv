import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "count-elements-with-at-least-k-greater-values",
  title: "Count Elements With at Least K Greater Values",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count Elements With at Least K Greater Values", text: "Count the elements of nums that have at least k other elements strictly greater than them." }],
};
