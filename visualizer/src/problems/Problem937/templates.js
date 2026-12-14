import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Bit Manipulation",
  pattern: "Bit Manipulation approach",
  templateName: "reorder-data-in-log-files",
  title: "Reorder Data in Log Files",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Reorder Data in Log Files", text: "Split letter logs from digit logs, sort letter logs by content then id, keep digit logs in place." }],
};
