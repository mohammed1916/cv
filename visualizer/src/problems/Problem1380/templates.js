// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Row minimums and column maximums.
import { python } from './algorithm';

const SIMILAR = [
  { number: 73, title: "Set Matrix Zeroes", relation: "similar_to", pattern: "record row and column facts, then apply" },
  { number: 766, title: "Toeplitz Matrix", relation: "similar_to", pattern: "check a property across a grid" },
  { number: 54, title: "Spiral Matrix", relation: "similar_to", pattern: "systematic grid traversal" },
];

export const template = {
  category: "Matrix Scan",
  pattern: "Row minimums and column maximums",
  templateName: "row-minimums-and-column-maximums",
  title: "Lucky Numbers in a Matrix",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Condition", text: "Use maximum in the row and minimum in the column instead." },
    { name: "Duplicates", text: "With repeats, compare values rather than positions." },
  ],
  patterns: [
    { name: "Precompute lines", text: "Row and column summaries avoid repeated scans." },
    { name: "Intersect", text: "Cells that satisfy both conditions are the answer." },
  ],
};
