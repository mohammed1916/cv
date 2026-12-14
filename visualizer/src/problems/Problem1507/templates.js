// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Split and map",
  templateName: "reformat-date",
  title: "Reformat Date",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Split and map", text: "Split the text into day, month and year, strip the suffix, pad the day and map the month name." },
  ],
};
