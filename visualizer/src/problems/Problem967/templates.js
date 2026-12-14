// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "DFS over digits",
  templateName: "numbers-with-same-consecutive-differences",
  title: "Numbers With Same Consecutive Differences",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "DFS over digits", text: "Choose each next digit as the previous digit plus or minus k when it is in range." },
  ],
};
