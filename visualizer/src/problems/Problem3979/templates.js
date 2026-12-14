import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-valid-pair-sum",
  title: "Maximum Valid Pair Sum",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum Valid Pair Sum", text: "Pick two positions at least k apart and maximise their sum. Walking the right end forward while tracking the best value that is allowed to pair with it keeps the scan linear." }],
};
