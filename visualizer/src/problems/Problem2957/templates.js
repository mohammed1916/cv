import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "remove-adjacent-almost-equal-characters",
  title: "Remove Adjacent Almost-Equal Characters",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Remove Adjacent Almost-Equal Characters", text: "Scan left to right; when a letter is almost equal to the one before it, change it and forget the old letter." }],
};
