// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Colour-by-colour DP",
  templateName: "probability-of-a-two-boxes-having-the-same-number-of-distinct-balls",
  title: "Probability of a Two Boxes Having The Same Number of Distinct Balls",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Colour-by-colour DP", text: "Process one colour at a time and track how many balls and distinct colours each box holds." },
  ],
};
