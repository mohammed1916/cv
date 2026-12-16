// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the rectangular artifacts that are fully uncovered by the dig cells.
import { python } from './algorithm';

const SIMILAR = [
  { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "mark cells on a grid" },
  { number: 463, title: "Island Perimeter", relation: 'similar_to', pattern: "count over grid cells" },
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: 'similar_to', pattern: "rectangle queries" },
];

export const template = {
  category: "Grid",
  pattern: "Mark then check",
  templateName: "mark-and-check",
  title: "Count Artifacts That Can Be Extracted",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count cells", text: "Count total uncovered cells." },
    { name: "Large grid", text: "Use 2D prefix sums for each artifact." },
  ],
  patterns: [
    { name: "Boolean grid", text: "Mark each dug cell." },
    { name: "Rectangle test", text: "Check all cells inside the artifact." },
  ],
};
