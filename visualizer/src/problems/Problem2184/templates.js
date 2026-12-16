// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the ways to build a wall of given height and width so no seam lines up with the one in the row above.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1411, title: "Number of Ways to Paint N × 3 Grid", relation: 'similar_to', pattern: "dynamic programming over row patterns" },
  { number: 790, title: "Domino and Tromino Tiling", relation: 'similar_to', pattern: "tiling count" },
  { number: 1220, title: "Count Vowels Permutation", relation: 'similar_to', pattern: "transition counting between states" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Row layouts and compatibility",
  templateName: "row-layout-dp",
  title: "Number of Ways to Build Sturdy Brick Wall",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Taller walls", text: "Run the transition more times." },
    { name: "Different bricks", text: "Change the allowed widths." },
  ],
  patterns: [
    { name: "Row patterns", text: "Enumerate every valid row first." },
    { name: "Compatibility matrix", text: "Two rows are compatible when their seam sets are disjoint." },
  ],
};
