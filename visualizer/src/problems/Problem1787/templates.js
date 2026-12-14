// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Bit Manipulation",
  pattern: "Bit DP over XOR states",
  templateName: "make-the-xor-of-all-segments-equal-to-zero",
  title: "Make the XOR of All Segments Equal to Zero",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Bit DP over XOR states", text: "Group positions by residue and track possible XOR values with a DP." },
  ],
};
