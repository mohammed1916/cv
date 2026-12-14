import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "analyze-subscription-conversion",
  title: "Analyze Subscription Conversion",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Analyze Subscription Conversion", text: "Teaching variant: a user converts when a paid activity row falls after the first free-trial row. For converted users, average the trial and paid durations per user, rounded to two decimals." }],
};
