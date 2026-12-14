import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "closest-fair-integer",
  title: "Closest Fair Integer",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Closest Fair Integer", text: "Check each integer from n upward; it is fair when its odd and even digit counts are equal." }],
};
