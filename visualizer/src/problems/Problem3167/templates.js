// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Combine groups per letter",
  templateName: "better-compression-of-string",
  title: "Better Compression of String",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Combine groups per letter", text: "Add up the frequencies for each letter, then write the letters in order." },
  ],
};
