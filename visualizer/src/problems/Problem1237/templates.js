import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "find-positive-integer-solution-for-a-given-equation",
  title: "Find Positive Integer Solution for a Given Equation",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find Positive Integer Solution for a Given Equation", text: "For a function increasing in both arguments, walk a pointer down the y axis while x climbs to find every pair equal to z." }],
};
