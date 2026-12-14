// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Tree DP with distance states",
  templateName: "subtree-inversion-sum-ii",
  title: "Subtree Inversion Sum II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Tree DP with distance states", text: "For each node keep rows indexed by distance to the nearest inverted ancestor, and merge children." },
  ],
};
