// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Union-find with pointers",
  templateName: "power-grid-maintenance",
  title: "Power Grid Maintenance",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Union-find with pointers", text: "Group connected stations with union-find, and keep a pointer to the smallest online station in each component." },
  ],
};
