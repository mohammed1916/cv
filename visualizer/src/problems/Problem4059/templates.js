// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Greedy bit-run placement",
  templateName: "lexicographically-largest-power-array",
  title: "Lexicographically Largest Power Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Greedy bit-run placement", text: "At each position take the candidate that keeps the most still-unbroken bits set, so earlier positions are as large as possible." },
  ],
};
