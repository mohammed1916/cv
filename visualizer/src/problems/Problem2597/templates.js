import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Backtracking",
  pattern: "Backtracking approach",
  templateName: "the-number-of-beautiful-subsets",
  title: "The Number of Beautiful Subsets",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "The Number of Beautiful Subsets", text: "Decide for each number whether to include it, blocking any number exactly k away from one already chosen." }],
};
