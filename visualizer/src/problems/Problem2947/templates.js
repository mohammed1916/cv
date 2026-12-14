// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Hash Table",
  pattern: "Enumerate substrings",
  templateName: "count-beautiful-substrings-i",
  title: "Count Beautiful Substrings I",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Enumerate substrings", text: "For each start, extend the end and track vowel and consonant counts." },
  ],
};
