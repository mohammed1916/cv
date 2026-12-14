// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sort then scan with a blocker",
  templateName: "find-the-number-of-ways-to-place-people-ii",
  title: "Find the Number of Ways to Place People II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sort then scan with a blocker", text: "Sort points and count pairs while tracking the highest point seen so far that blocks the rectangle." },
  ],
};
