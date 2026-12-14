// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Bit Manipulation",
  pattern: "Enumerate seeds then sweep",
  templateName: "color-the-triangle-red",
  title: "Color the Triangle Red",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Enumerate seeds then sweep", text: "Find starting cells that can color the triangle, then sweep outward to fill the rest." },
  ],
};
