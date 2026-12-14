import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "find-the-minimum-area-to-cover-all-ones-ii",
  title: "Find the Minimum Area to Cover All Ones II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find the Minimum Area to Cover All Ones II", text: "Three non-overlapping rectangles can always be separated by straight cuts, so try every such split and keep the smallest total box area." }],
};
