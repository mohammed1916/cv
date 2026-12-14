import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "General",
  pattern: "General approach",
  templateName: "stone-game",
  title: "Stone Game",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Stone Game", text: "Interval DP on the best score lead a player can force on every sub-row of piles." }],
};
