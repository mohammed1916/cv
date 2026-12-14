// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "General",
  pattern: "Row and column counts",
  templateName: "count-servers-that-communicate",
  title: "Count Servers that Communicate",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Row and column counts", text: "Count servers in each row and column, then count servers whose row or column has another server." },
  ],
};
