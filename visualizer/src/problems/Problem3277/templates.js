import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-xor-score-subarray-queries",
  title: "Maximum XOR Score Subarray Queries",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum XOR Score Subarray Queries", text: "For each query range, find the largest XOR score among the subarrays inside it. A subarray\\'s score is what remains after repeatedly replacing it with the XORs of its neighboring pairs until one value is left." }],
};
