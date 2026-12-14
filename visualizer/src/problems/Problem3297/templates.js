import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "count-substrings-that-can-be-rearranged-to-contain-a-string-i",
  title: "Count Substrings That Can Be Rearranged to Contain a String I",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count Substrings That Can Be Rearranged to Contain a String I", text: "A substring can be rearranged to start with word2 when it holds at least as many of each letter as word2 does." }],
};
