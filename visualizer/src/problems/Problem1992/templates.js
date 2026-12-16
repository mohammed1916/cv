// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Scan for a top-left cell and extend to the bottom-right.
import { python } from './algorithm';

const SIMILAR = [
  { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "groups in a grid" },
  { number: 695, title: "Max Area of Island", relation: 'similar_to', pattern: "grid components" },
];

export const template = {
  category: "Grid scan",
  pattern: "Find top-left then extend",
  templateName: "rectangle-corner-scan",
  title: "Farmland rectangles",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count only", text: "Count the rectangles." },
    { name: "Irregular shapes", text: "Use a search for non-rectangular groups." },
  ],
  patterns: [
    { name: "Top-left first", text: "Row-major scanning finds the corner first." },
    { name: "Mark visited", text: "Mark the cells already reported." },
  ],
};
