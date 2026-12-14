// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Single pass OR",
  templateName: "bitwise-or-of-even-numbers-in-an-array",
  title: "Bitwise OR of Even Numbers in an Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Single pass OR", text: "Scan the array once and OR together the even values." },
  ],
};
