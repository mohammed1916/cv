import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "count-subarrays-with-k-distinct-integers",
  title: "Count Subarrays With K Distinct Integers",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count Subarrays With K Distinct Integers", text: "Counts valid windows from each left end by growing the right end and checking the distinct-value count and per-value minimums." }],
};
