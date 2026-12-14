import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "minimum-number-of-operations-to-make-array-xor-equal-to-k",
  title: "Minimum Number of Operations to Make Array XOR Equal to K",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Number of Operations to Make Array XOR Equal to K", text: "Fold the array with XOR, then count the bits where that result differs from k, since each bit flip fixes one." }],
};
