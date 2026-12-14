// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "General",
  pattern: "Sort queries and add rooms in size order",
  templateName: "closest-room",
  title: "Closest Room",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sort queries and add rooms in size order", text: "Process queries by minimum size descending, add qualifying rooms to a sorted set of ids, then search for the nearest id." },
  ],
};
