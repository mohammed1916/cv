// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Decide whether a stamp can cover every empty cell using placements that avoid blocked cells.
import { python } from './algorithm';

const SIMILAR = [
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: 'similar_to', pattern: "2D prefix sums" },
  { number: 221, title: "Maximal Square", relation: 'similar_to', pattern: "test rectangles against a grid" },
  { number: 1074, title: "Number of Submatrices That Sum to Target", relation: 'similar_to', pattern: "rectangle sums" },
];

export const template = {
  category: "2D prefix sums",
  pattern: "Prefix sums and difference grid",
  templateName: "prefix-and-difference-grid",
  title: "Stamping the Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rotated stamp", text: "Try both stamp orientations." },
    { name: "Count placements", text: "Count valid positions instead of testing coverage." },
  ],
  patterns: [
    { name: "Prefix test", text: "Use a prefix sum to test an empty rectangle quickly." },
    { name: "Difference grid", text: "Use a 2D difference array to paint coverage in one pass." },
  ],
};
