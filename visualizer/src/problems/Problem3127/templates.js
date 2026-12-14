// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Count the blue cells",
  templateName: "make-a-square-with-the-same-color",
  title: "Make a Square with the Same Color",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Count the blue cells", text: "A square needs one change exactly when it holds one or three blue cells, so counting decides the answer." },
  ],
};
