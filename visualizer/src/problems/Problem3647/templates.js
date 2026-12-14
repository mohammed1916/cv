// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Two-dimensional knapsack",
  templateName: "maximum-weight-in-two-bags",
  title: "Maximum Weight in Two Bags",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Two-dimensional knapsack", text: "Fill a table indexed by the remaining capacity of each bag, item by item." },
  ],
};
