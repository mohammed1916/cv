// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Filter then take the best",
  templateName: "best-reachable-tower",
  title: "Best Reachable Tower",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Filter then take the best", text: "Keep towers within the radius and compare quality with the coordinate tie-break." },
  ],
};
