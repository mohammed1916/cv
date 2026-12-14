// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sum each window",
  templateName: "sum-of-variable-length-subarrays",
  title: "Sum of Variable Length Subarrays",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sum each window", text: "Add the values in every window directly." },
  ],
};
