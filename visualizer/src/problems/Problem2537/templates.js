import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "count-the-number-of-good-subarrays",
  title: "Count the Number of Good Subarrays",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count the Number of Good Subarrays", text: "Track equal index pairs in a sliding window and count every start that still holds at least k pairs." }],
};
