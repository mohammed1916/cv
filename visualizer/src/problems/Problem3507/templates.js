// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Simulate removals",
  templateName: "minimum-pair-removal-to-sort-array-i",
  title: "Minimum Pair Removal to Sort Array I",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Simulate removals", text: "Repeatedly remove the adjacent pair with the smallest sum until the array is sorted." },
  ],
};
