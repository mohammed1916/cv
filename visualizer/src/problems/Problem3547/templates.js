// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Degree-based path or cycle",
  templateName: "maximum-sum-of-edge-values-in-a-graph",
  title: "Maximum Sum of Edge Values in a Graph",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Degree-based path or cycle", text: "A connected graph of degree at most two is a path or a cycle, so sort the values and assign them." },
  ],
};
