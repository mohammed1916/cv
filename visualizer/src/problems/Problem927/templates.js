// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "General",
  pattern: "Ones split and match",
  templateName: "three-equal-parts",
  title: "Three Equal Parts",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Ones split and match", text: "Ones must divide evenly among the parts; the first part's start is fixed by its first one, and the trailing zeros must match." },
  ],
};
