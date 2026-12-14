// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Reflect and sort",
  templateName: "sort-integers-by-binary-reflection",
  title: "Sort Integers by Binary Reflection",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Reflect and sort", text: "Compute each reflected value once per comparison, then sort by the reflection and the original value." },
  ],
};
