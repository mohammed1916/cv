// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Check each number",
  templateName: "count-fancy-numbers-in-a-range",
  title: "Count Fancy Numbers in a Range",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Check each number", text: "Test every number in the range directly for monotone digits." },
  ],
};
