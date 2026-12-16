// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Group by row plus column.
import { python } from './algorithm';

const SIMILAR = [
  { number: 498, title: "Diagonal Traverse", relation: "similar_to", pattern: "traversing by diagonals" },
  { number: 54, title: "Spiral Matrix", relation: "similar_to", pattern: "ordered grid reading" },
  { number: 1329, title: "Sort the Matrix Diagonally", relation: "similar_to", pattern: "diagonals share row minus column" },
];

export const template = {
  category: "Diagonal Traversal",
  pattern: "Group by row plus column",
  templateName: "group-by-row-plus-column",
  title: "Diagonal Traverse II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Alternate direction each diagonal." },
    { name: "Shape", text: "A regular matrix removes the length checks." },
  ],
  patterns: [
    { name: "Diagonal index", text: "Row plus column groups the cells." },
    { name: "Bottom up", text: "Read from the highest row first." },
  ],
};
