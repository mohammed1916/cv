import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "minimum-number-of-operations-to-have-distinct-elements",
  title: "Minimum Number of Operations to Have Distinct Elements",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Number of Operations to Have Distinct Elements", text: "While the array still contains a repeated value, drop its first three elements, or all of them if fewer remain. Return how many drops are needed." }],
};
