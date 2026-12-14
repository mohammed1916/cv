import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Generator",
  pattern: "Generator approach",
  templateName: "date-range-generator",
  title: "Date Range Generator",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Date Range Generator", text: "Yield calendar dates one step at a time, from a start date toward an end date. The" }],
};
