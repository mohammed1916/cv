import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "online-majority-element-in-subarray",
  title: "Online Majority Element In Subarray",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Online Majority Element In Subarray", text: "Answer each range query by counting values inside the range; a value that reaches the threshold is the majority." }],
};
