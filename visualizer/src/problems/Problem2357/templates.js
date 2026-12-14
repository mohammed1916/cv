import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "make-array-zero-by-subtracting-equal-amounts",
  title: "Make Array Zero by Subtracting Equal Amounts",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Make Array Zero by Subtracting Equal Amounts", text: "Each operation removes the smallest positive value from every positive entry, so the answer is the number of distinct positive values." }],
};
