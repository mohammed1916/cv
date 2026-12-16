// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Shrinking boundaries",
  templateName: "spiral-fill-boundaries",
  title: "Spiral Matrix II",
  similarProblems: [
    { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "shrinking boundaries" },
    { number: 885, title: "Spiral Matrix III", relation: 'similar_to', pattern: "shrinking boundaries" },
    { number: 48, title: "Rotate Image", relation: 'similar_to', pattern: "shrinking boundaries" },
  ],
  code: python,
  commonChanges: [
    { name: "Rectangular grid", text: "Use separate row and column counts and stop when either side closes." },
    { name: "Read instead of fill", text: "Replace the write with a read to get Spiral Matrix." },
  ],
  patterns: [
    { name: "Four sides", text: "Fill the top, right, bottom and left sides one after another." },
    { name: "Boundary shrink", text: "After each side move that boundary inward and test for empty." },
  ],
};
