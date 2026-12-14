import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "shortest-subarray-with-or-at-least-k-ii",
  title: "Shortest Subarray With OR at Least K II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Shortest Subarray With OR at Least K II", text: "A sliding window with per-bit counts shrinks from the left while the OR stays at least k." }],
};
