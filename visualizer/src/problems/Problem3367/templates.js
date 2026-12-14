// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sorted edges and tree dynamic programming",
  templateName: "maximize-sum-of-weights-after-edge-removals",
  title: "Maximize Sum of Weights after Edge Removals",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sorted edges and tree dynamic programming", text: "Sort edges by weight, keep the largest that fit the degree limit, and combine the results over subtrees." },
  ],
};
