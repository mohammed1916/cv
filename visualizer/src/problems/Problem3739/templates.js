import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "count-subarrays-with-majority-element-ii",
  title: "Count Subarrays With Majority Element II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count Subarrays With Majority Element II", text: "Map each value to +1 when it equals the target and -1 otherwise, then count subarrays whose balance is positive." }],
};
