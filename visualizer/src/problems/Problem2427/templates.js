// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Loop over the smaller number",
  templateName: "number-of-common-factors",
  title: "Number of Common Factors",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Loop over the smaller number", text: "Test each candidate up to the smaller number and count the common divisors." },
  ],
};
