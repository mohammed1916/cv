import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Window fixable with one change",
  templateName: "arithmetic-run-one-change",
  title: "Longest arithmetic sequence after changing at most one element",
  similarProblems: [
    { number: 1218, title: "Longest Arithmetic Subsequence of Given Difference", relation: "similar_to", pattern: "arithmetic progression with a fixed step" },
    { number: 1027, title: "Longest Arithmetic Subsequence", relation: "similar_to", pattern: "arithmetic runs found by comparing differences" },
    { number: 978, title: "Longest Turbulent Subarray", relation: "similar_to", pattern: "longest window that satisfies a pattern" },
  ],
  code: python,
  commonChanges: [
    { name: "No change allowed", text: "Drop the removal of one position and require all differences equal." },
    { name: "Changes at most k", text: "Count the number of positions off the line and allow up to k." },
    { name: "Integer step only", text: "Require the shared step to be an integer, as here, or allow fractions to widen the check." },
  ],
  patterns: [
    { name: "Try each removed position", text: "For each window, leave one index out and check that the rest lie on a line." },
    { name: "Short windows", text: "A window of at most three values can always be fixed by one change." },
  ],
};
