// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Two-end chunk matching",
  templateName: "longest-chunked-palindrome-decomposition",
  title: "Longest Chunked Palindrome Decomposition",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Two-end chunk matching", text: "Match the shortest equal prefix and suffix, then recurse on the middle." },
  ],
};
