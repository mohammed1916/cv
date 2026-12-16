// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Ring extraction.
import { python } from './algorithm';

const SIMILAR = [
  { number: 48, title: "Rotate Image", relation: 'similar_to', pattern: "grid rotation" },
  { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "ring walk" },
];

export const template = {
  category: "Matrix",
  pattern: "Ring extraction",
  templateName: 'problem1914-main',
  title: "Cyclically Rotating a Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Clockwise instead." },
    { name: "Rotation", text: "Slice shift." },
  ],
  patterns: [
    { name: "Layers", text: "Ring by ring." },
    { name: "Modulo", text: "Reduce k." },
  ],
};
