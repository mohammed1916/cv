import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "count-values-with-equally-spaced-occurrences-ii",
  title: "Count Values With Equally Spaced Occurrences II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count Values With Equally Spaced Occurrences II", text: "Group the indices of each value; a value with three or more hits counts only when every consecutive gap in its list is the same." }],
};
