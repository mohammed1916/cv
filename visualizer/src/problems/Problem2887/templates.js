// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "General",
  pattern: "Mask then assign",
  templateName: "fill-missing-data",
  title: "Fill Missing Data",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Mask then assign", text: "Build a mask of missing quantities and set those entries to zero." },
  ],
};
