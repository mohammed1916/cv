import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-absolute-difference-between-elements-with-constraint",
  title: "Minimum Absolute Difference Between Elements With Constraint",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Absolute Difference Between Elements With Constraint", text: "Sweep right, keep the values at least x positions behind in a sorted set, and check the nearest neighbours of each value in that set." }],
};
