// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Binary search on value",
  templateName: "median-of-a-row-wise-sorted-matrix",
  title: "Median of a Row Wise Sorted Matrix",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Binary search on value", text: "Binary search the value range and count how many entries are at most the midpoint using each sorted row." },
  ],
};
