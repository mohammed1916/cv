// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "0/1 knapsack over powers",
  templateName: "ways-to-express-an-integer-as-sum-of-powers",
  title: "Ways to Express an Integer as Sum of Powers",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "0/1 knapsack over powers", text: "Each base can be used at most once, so process bases and update sums from high to low." },
  ],
};
