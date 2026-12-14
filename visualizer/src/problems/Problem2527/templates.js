// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Closed form",
  templateName: "find-xor-beauty-of-array",
  title: "Find Xor-Beauty of Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Closed form", text: "Each element's contribution simplifies, so the answer is the xor of all values." },
  ],
};
