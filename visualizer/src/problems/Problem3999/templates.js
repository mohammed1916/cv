// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Canonical rotations",
  templateName: "minimum-number-of-string-groups-through-transformations",
  title: "Minimum Number of String Groups Through Transformations",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Canonical rotations", text: "Map each word to a canonical pair of smallest rotations using a two-pointer minimum rotation." },
  ],
};
