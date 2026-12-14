// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Overall and per-city averages",
  templateName: "find-expensive-cities",
  title: "Find Expensive Cities",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Overall and per-city averages", text: "Compute the overall average, then compare each city's average with it." },
  ],
};
