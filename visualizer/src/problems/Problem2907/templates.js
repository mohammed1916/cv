// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Scan each middle index",
  templateName: "maximum-profitable-triplets-with-increasing-prices-i",
  title: "Maximum Profitable Triplets With Increasing Prices I",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Scan each middle index", text: "For each middle index, find the best profit on the left with a smaller price and the best on the right with a larger price." },
  ],
};
