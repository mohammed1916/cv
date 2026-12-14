import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "get-the-maximum-score",
  title: "Get the Maximum Score",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Get the Maximum Score", text: "Walk two sorted lists with two pointers, keeping a running sum for each; at each shared value, switch to whichever running sum is larger." }],
};
