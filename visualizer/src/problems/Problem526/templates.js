// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Fill positions with pruning",
  templateName: "fill-positions-with-pruning",
  title: "Beautiful Arrangement",
  similarProblems: [
    { number: 46, title: "Permutations", relation: 'similar_to', pattern: "fill positions with pruning" },
    { number: 51, title: "N-Queens", relation: 'similar_to', pattern: "fill positions with pruning" },
  ],
  code: python,
  commonChanges: [
    { name: "Rule", text: "Replace the divisibility test with another position constraint." },
    { name: "Order", text: "Fill from the last position back to prune sooner." },
  ],
  patterns: [
    { name: "Used mask", text: "Track which numbers are used with a visited array or bitmask." },
    { name: "Prune early", text: "Skip a number the moment it fails the rule for the current position." },
  ],
};
