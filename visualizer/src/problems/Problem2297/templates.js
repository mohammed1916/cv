import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "jump-game-viii",
  title: "Jump Game VIII",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Jump Game VIII", text: "Two monotonic stacks track the rising and falling jumps; each index takes the cheapest legal source." }],
};
