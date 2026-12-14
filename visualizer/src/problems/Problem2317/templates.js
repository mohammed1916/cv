import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "maximum-xor-after-operations",
  title: "Maximum XOR After Operations",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum XOR After Operations", text: "Operations can only clear bits, so the largest achievable XOR is the OR of all numbers." }],
};
