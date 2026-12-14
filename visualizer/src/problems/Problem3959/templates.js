import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "check-good-integer",
  title: "Check Good Integer",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Check Good Integer", text: "Add up the squares of the digits, subtract the plain digit sum, and check whether the difference reaches fifty." }],
};
