// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sort and push the median",
  templateName: "minimum-operations-to-make-median-of-array-equal-to-k",
  title: "Minimum Operations to Make Median of Array Equal to K",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sort and push the median", text: "Only the median position decides the median, so from the sorted array the numbers from the median onward (or up to it) are moved toward k." },
  ],
};
