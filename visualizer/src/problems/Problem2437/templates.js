import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "number-of-valid-clock-times",
  title: "Number of Valid Clock Times",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Number of Valid Clock Times", text: "Count the hours and minutes that fit each half of the pattern, then multiply the two counts." }],
};
