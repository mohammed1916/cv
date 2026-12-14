// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Rebuild each node's string",
  templateName: "check-if-dfs-strings-are-palindromes",
  title: "Check if DFS Strings Are Palindromes",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Rebuild each node's string", text: "For each node, build its depth-first string and test it for palindrome." },
  ],
};
