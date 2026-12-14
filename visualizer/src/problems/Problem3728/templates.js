// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Prefix sums with a hash map",
  templateName: "stable-subarrays-with-equal-boundary-and-interior-sum",
  title: "Stable Subarrays With Equal Boundary and Interior Sum",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Prefix sums with a hash map", text: "Record prefix sums with a hash map and count matching right boundaries." },
  ],
};
