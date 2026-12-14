// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "General",
  pattern: "Pairwise overlap",
  templateName: "find-the-largest-area-of-square-inside-two-rectangles",
  title: "Find the Largest Area of Square Inside Two Rectangles",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Pairwise overlap", text: "For each pair, take the overlap width and height, and use the smaller side to form the square." },
  ],
};
