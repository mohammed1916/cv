// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix",
  pattern: "Flatten and rotate",
  templateName: "problem1260-main",
  title: "Shift 2D Grid",
  similarProblems: [
    {
      "number": 48,
      "title": "Rotate Image",
      "relation": "similar_to",
      "pattern": "matrix movement"
    },
    {
      "number": 189,
      "title": "Rotate Array",
      "relation": "similar_to",
      "pattern": "rotation by k"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Shift backward", text: "Use a negative k, or subtract from the length first." },
    { name: "In place", text: "Use a cycle-following swap to avoid a second grid." },
  ],
  patterns: [
    { name: "Reading order index", text: "Convert a cell to row times width plus column." },
    { name: "Modulo wrap", text: "Take k modulo the cell count." },
  ],
};
