// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Sort into blocks",
  templateName: "maximum-median-sum-of-subsequences-of-size-3",
  title: "Maximum Median Sum of Subsequences of Size 3",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sort into blocks", text: "Sort the values and take medians from blocks of three in a fixed pattern." },
  ],
};
