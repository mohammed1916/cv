// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Group by cycle and median",
  templateName: "make-k-subarray-sums-equal",
  title: "Make K-Subarray Sums Equal",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Group by cycle and median", text: "Indices in the same cycle share a sum, so each group is set to its median to minimize changes." },
  ],
};
