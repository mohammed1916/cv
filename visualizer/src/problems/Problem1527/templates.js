// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Scan and test codes",
  templateName: "patients-with-a-condition",
  title: "Patients With a Condition",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Scan and test codes", text: "Split each condition text into codes and test each for the prefix." },
  ],
};
