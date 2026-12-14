// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Function",
  pattern: "Constant return",
  templateName: "create-hello-world-function",
  title: "Create Hello World Function",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Constant return", text: "Return the literal string on each call." },
  ],
};
