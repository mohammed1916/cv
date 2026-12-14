import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "semi-ordered-permutation",
  title: "Semi-Ordered Permutation",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Semi-Ordered Permutation", text: "Move 1 to the front and n to the back with adjacent swaps, sharing one swap when 1 sits after n." }],
};
