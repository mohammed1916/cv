import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "total-traveled-distance",
  title: "Total Traveled Distance",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Total Traveled Distance", text: "SQL walkthrough: left-join rides onto users so that riders and non-riders both appear, then sum distances. The sample tables are invented for teaching." }],
};
