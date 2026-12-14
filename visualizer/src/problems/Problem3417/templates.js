import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "zigzag-grid-traversal-with-skip",
  title: "Zigzag Grid Traversal With Skip",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Zigzag Grid Traversal With Skip", text: "Walk the grid in zigzag order, keeping every other cell by position, and return the kept values in order." }],
};
