// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sort each window",
  templateName: "minimum-absolute-difference-in-sliding-submatrix",
  title: "Minimum Absolute Difference in Sliding Submatrix",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sort each window", text: "Collect the values of each submatrix, sort them, and compare neighbours." },
  ],
};
