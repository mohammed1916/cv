import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Breadth-First Search",
  pattern: "Breadth-First Search approach",
  templateName: "minimum-knight-moves",
  title: "Minimum Knight Moves",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Knight Moves", text: "Expand the knight’s reachable cells in rings with breadth-first search; the first time the target is popped gives the fewest moves." }],
};
