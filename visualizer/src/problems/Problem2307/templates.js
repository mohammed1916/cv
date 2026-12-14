// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Union Find",
  pattern: "Weighted union-find",
  templateName: "check-for-contradictions-in-equations",
  title: "Check for Contradictions in Equations",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Weighted union-find", text: "Store each variable's ratio to its root and check that every new equation fits the ratios already known." },
  ],
};
