// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Bellman-Ford style relaxation",
  templateName: "maximize-amount-after-two-days-of-conversions",
  title: "Maximize Amount After Two Days of Conversions",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Bellman-Ford style relaxation", text: "Relax every conversion rate for each day in turn to find the best amount in each currency." },
  ],
};
