// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Trial division each step",
  templateName: "smallest-value-after-replacing-with-sum-of-prime-factors",
  title: "Smallest Value After Replacing With Sum of Prime Factors",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Trial division each step", text: "Factor the current value by trial division, replace it with the sum, and repeat." },
  ],
};
