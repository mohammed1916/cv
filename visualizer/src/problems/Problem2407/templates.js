// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Segment tree over values",
  templateName: "longest-increasing-subsequence-ii",
  title: "Longest Increasing Subsequence II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Segment tree over values", text: "Store the best length ending at each value in a segment tree and query the range of values within k below." },
  ],
};
