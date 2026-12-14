// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Split on the wildcard and search",
  templateName: "substring-matching-pattern",
  title: "Substring Matching Pattern",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Split on the wildcard and search", text: "Split the pattern at the wildcard and check that both parts appear in order in the string." },
  ],
};
