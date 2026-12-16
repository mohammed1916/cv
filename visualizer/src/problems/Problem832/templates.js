// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 48, title: "Rotate Image", relation: 'similar_to', pattern: "change cells of a square grid" },
  { number: 867, title: "Transpose Matrix", relation: 'similar_to', pattern: "move cells to new positions" },
];

export const template = {
  category: "Matrix",
  pattern: "Row-wise transform",
  templateName: "flipping-an-image",
  title: "Flipping an Image",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Operation", text: "Reverse and invert here; use another per-row transform for other tasks." },
    { name: "In place", text: "Swap pairs from both ends of a row, handling the middle cell." },
  ],
  patterns: [
    { name: "Two pointers per row", text: "Swap from both ends and move inward." },
    { name: "Invert while moving", text: "Invert each bit as it moves, and the middle one alone." },
  ],
};
