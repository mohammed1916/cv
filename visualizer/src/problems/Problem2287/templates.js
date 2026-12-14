// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Hash Table",
  pattern: "Count letters",
  templateName: "rearrange-characters-to-make-target-string",
  title: "Rearrange Characters to Make Target String",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Count letters", text: "Count each letter in both strings and take the minimum of the available count divided by the needed count." },
  ],
};
