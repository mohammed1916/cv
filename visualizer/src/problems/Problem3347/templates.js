// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Counting with sorted arrays",
  templateName: "maximum-frequency-of-an-element-after-performing-operations-ii",
  title: "Maximum Frequency of an Element After Performing Operations II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Counting with sorted arrays", text: "Sort the values and count the numbers that reach each candidate with binary search." },
  ],
};
