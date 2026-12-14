// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sliding window with at most one zero",
  templateName: "max-consecutive-ones-ii",
  title: "Max Consecutive Ones II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sliding window with at most one zero", text: "Extend the window on the right. When it holds two zeros, move the left edge until one zero remains, and keep the largest window length." },
  ],
};
