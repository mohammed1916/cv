// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Row and column caps",
  templateName: "max-increase-to-keep-city-skyline",
  title: "Max Increase to Keep City Skyline",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Row and column caps", text: "Each building can rise to the smaller of its row maximum and column maximum, so take those maxima and sum the safe increases." },
  ],
};
