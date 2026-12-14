// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "DP over prefixes",
  templateName: "extra-characters-in-a-string",
  title: "Extra Characters in a String",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "DP over prefixes", text: "Track the fewest extra characters for each prefix, and extend it with a dictionary word or a skipped character." },
  ],
};
