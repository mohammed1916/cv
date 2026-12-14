import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "swap-adjacent-in-lr-string",
  title: "Swap Adjacent in LR String",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Swap Adjacent in LR String", text: "Two pointers match the L and R letters in order while checking they only move in their legal direction." }],
};
