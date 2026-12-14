// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sum distinct positives",
  templateName: "maximum-unique-subarray-sum-after-deletion",
  title: "Maximum Unique Subarray Sum After Deletion",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sum distinct positives", text: "Keep each distinct value once and take the sum of the positive values." },
  ],
};
