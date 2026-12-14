// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Median and nearest palindromes",
  templateName: "minimum-cost-to-make-array-equalindromic",
  title: "Minimum Cost to Make Array Equalindromic",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Median and nearest palindromes", text: "Only the palindromes closest to the median can be optimal, so test those candidates and keep the cheapest total." },
  ],
};
