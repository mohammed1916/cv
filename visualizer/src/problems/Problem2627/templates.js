// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "JavaScript",
  pattern: "Reset a timer on each call",
  templateName: "debounce",
  title: "Debounce",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Reset a timer on each call", text: "Clear the pending timer each time the function is called, then start a new one that runs the latest arguments." },
  ],
};
