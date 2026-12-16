// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: canonical shape.
import { python } from './algorithm'

const SIMILAR = [
  { number: 694, title: "Number of Distinct Islands", relation: 'similar_to', pattern: "same canonical shape idea" },
  { number: 695, title: "Max Area of Island", relation: 'similar_to', pattern: "same canonical shape idea" },
];

export const template = {
  category: "Grid",
  pattern: "Canonical shape",
  templateName: "island-canonical-form",
  title: "Number of Distinct Islands II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Orientations", text: "Generate the eight rotation and reflection variants and keep the smallest." },
    { name: "Shape key", text: "Anchor cells to a corner before comparing so position does not matter." },
  ],
  patterns: [
    { name: "Flood fill then normalise", text: "Collect each connected component, then reduce it to a comparable key." },
    { name: "Set of keys", text: "A hash set of canonical keys counts distinct shapes." },
  ],
};
