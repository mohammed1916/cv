// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Dynamic programming over prefixes",
  templateName: "minimum-cost-to-split-an-array",
  title: "Minimum Cost to Split an Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Dynamic programming over prefixes", text: "Let the best cost of each prefix come from every possible last piece." },
  ],
};
