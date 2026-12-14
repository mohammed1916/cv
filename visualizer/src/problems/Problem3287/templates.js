// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Dynamic programming over OR values",
  templateName: "find-the-maximum-sequence-value-of-array",
  title: "Find the Maximum Sequence Value of Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Dynamic programming over OR values", text: "Track the sets of reachable OR values for each subsequence length, with values bounded by 5 bits." },
  ],
};
