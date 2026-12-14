import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "rotate-non-negative-elements",
  title: "Rotate Non Negative Elements",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Rotate Non Negative Elements", text: "Rotate only the non-negative values among themselves, keeping every negative value in its own slot." }],
};
