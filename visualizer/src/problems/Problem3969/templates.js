// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Direct scan",
  templateName: "valid-subarrays-with-matching-sum-digits-i",
  title: "Valid Subarrays With Matching Sum Digits I",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Direct scan", text: "Grow each subarray from every start, read the first and last digits of its sum, and count matches." },
  ],
};
