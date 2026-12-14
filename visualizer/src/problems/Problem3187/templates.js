// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Fenwick tree of peak marks",
  templateName: "peaks-in-array",
  title: "Peaks in Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Fenwick tree of peak marks", text: "A peak changes only near an update, so three positions are rechecked, and range counts come from a Fenwick tree." },
  ],
};
