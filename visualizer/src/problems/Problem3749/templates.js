// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Recursive descent",
  templateName: "evaluate-valid-expressions",
  title: "Evaluate Valid Expressions",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Recursive descent", text: "Read each call, evaluate its two arguments recursively, and apply the operator." },
  ],
};
