// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Object",
  pattern: "Check for keys",
  templateName: "is-object-empty",
  title: "Is Object Empty",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Check for keys", text: "Check whether the list of own keys is empty." },
  ],
};
