import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "General",
  pattern: "General approach",
  templateName: "smallest-absent-positive-greater-than-average",
  title: "Smallest Absent Positive Greater Than Average",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Smallest Absent Positive Greater Than Average", text: "Find the average of the values, then count upward from the first integer above it until one is missing from the list." }],
};
