// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Group and maximum time",
  templateName: "bikes-last-time-used",
  title: "Bikes Last Time Used",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Group and maximum time", text: "Group the rides by bike, take the latest end time, and sort the bikes by it." },
  ],
};
