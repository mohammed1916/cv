import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers",
  title: "Number of Ways Where Square of Number Is Equal to Product of Two Numbers",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Number of Ways Where Square of Number Is Equal to Product of Two Numbers", text: "Count every pair product in one list in a hash table, then look up each square from the other list in constant time." }],
};
