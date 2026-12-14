// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "DP over last value",
  templateName: "make-array-strictly-increasing",
  title: "Make Array Strictly Increasing",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "DP over last value", text: "Keep the fewest replacements for each last value, and binary search the sorted second array for the next larger value." },
  ],
};
