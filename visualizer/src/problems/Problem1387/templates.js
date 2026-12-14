// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Memoized step count then sort",
  templateName: "sort-integers-by-the-power-value",
  title: "Sort Integers by The Power Value",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Memoized step count then sort", text: "Compute each step count once and sort by count, then value." },
  ],
};
