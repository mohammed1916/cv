// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Dynamic programming over reachable balances",
  templateName: "check-if-there-is-a-valid-parentheses-string-path",
  title: "Check if There Is a Valid Parentheses String Path",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Dynamic programming over reachable balances", text: "Each cell keeps the set of balances reachable along a path into it, and the grid is valid when the end reaches zero." },
  ],
};
