// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Hash set lookup",
  templateName: "number-of-arithmetic-triplets",
  title: "Number of Arithmetic Triplets",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Hash set lookup", text: "For each value, check whether value plus the difference and value plus twice the difference are in the set." },
  ],
};
