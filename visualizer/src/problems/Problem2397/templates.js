import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-rows-covered-by-columns",
  title: "Maximum Rows Covered by Columns",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum Rows Covered by Columns", text: "Try every choice of columns as a bitmask and count the rows whose 1s all fall inside the choice." }],
};
