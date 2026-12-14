// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Digit dynamic programming",
  templateName: "number-of-beautiful-integers-in-the-range",
  title: "Number of Beautiful Integers in the Range",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Digit dynamic programming", text: "Track the even-minus-odd difference and the remainder modulo k while building digits under the bound." },
  ],
};
