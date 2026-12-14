import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Backtracking",
  pattern: "Backtracking approach",
  templateName: "permutations-iii",
  title: "Permutations III",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Permutations III", text: "Build permutations left to right, skipping any value whose parity matches its neighbour; trying values in order yields them sorted." }],
};
