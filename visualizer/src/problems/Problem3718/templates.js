import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "smallest-missing-multiple-of-k",
  title: "Smallest Missing Multiple of K",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Smallest Missing Multiple of K", text: "Walk the positive multiples of k in order and stop at the first one that does not appear in nums." }],
};
