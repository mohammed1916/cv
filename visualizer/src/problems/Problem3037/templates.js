import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Stream",
  pattern: "Stream approach",
  templateName: "find-pattern-in-infinite-stream-ii",
  title: "Find Pattern in Infinite Stream II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find Pattern in Infinite Stream II", text: "Build a failure table for the pattern, then follow the bit stream with one matched-prefix state; a mismatch falls back through the table instead of rereading bits." }],
};
