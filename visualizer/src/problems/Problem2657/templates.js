import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "find-the-prefix-common-array-of-two-arrays",
  title: "Find the Prefix Common Array of Two Arrays",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find the Prefix Common Array of Two Arrays", text: "Track the values seen so far in each permutation with two sets; each new value that the other side has already seen adds one to the running count." }],
};
