import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-number-of-integers-to-choose-from-a-range-ii",
  title: "Maximum Number of Integers to Choose From a Range II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum Number of Integers to Choose From a Range II", text: "Take the smallest allowed numbers first; walk the gaps between banned values and size each gap by binary search on the budget." }],
};
