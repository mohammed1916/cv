import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "frog-position-after-t-seconds",
  title: "Frog Position After T Seconds",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Frog Position After T Seconds", text: "Split the frog probability evenly among unvisited children level by level, and stop when the time runs out." }],
};
