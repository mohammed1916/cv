import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "sort-the-olympic-table",
  title: "Sort the Olympic Table",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Sort the Olympic Table", text: "SQL walkthrough with invented sample tables. Order a medal table by gold, silver and bronze counts, then by country name." }],
};
