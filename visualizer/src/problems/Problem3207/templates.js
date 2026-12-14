// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Greedy with two pointers",
  templateName: "maximum-points-after-enemy-battles",
  title: "Maximum Points After Enemy Battles",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Greedy with two pointers", text: "Pay for the cheapest enemy to gain points, and mark the strongest enemies only when stuck." },
  ],
};
