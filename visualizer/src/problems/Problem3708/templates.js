// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Extend or restart",
  templateName: "longest-fibonacci-subarray",
  title: "Longest Fibonacci Subarray",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Extend or restart", text: "Scan once, extending the current run when the next value fits and restarting otherwise." },
  ],
};
