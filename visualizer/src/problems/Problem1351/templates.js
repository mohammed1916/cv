// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Walk the boundary of a sorted grid.
import { python } from './algorithm';

const SIMILAR = [
  { number: 74, title: "Search a 2D Matrix", relation: "similar_to", pattern: "binary search or corner walk in a sorted grid" },
  { number: 240, title: "Search a 2D Matrix II", relation: "similar_to", pattern: "staircase walk from a corner" },
  { number: 378, title: "Kth Smallest Element in a Sorted Matrix", relation: "similar_to", pattern: "use the sorted order of rows and columns" },
];

export const template = {
  category: "Staircase Search",
  pattern: "Walk the boundary of a sorted grid",
  templateName: "walk-the-boundary-of-a-sorted-grid",
  title: "Count Negative Numbers in a Sorted Matrix",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Target", text: "Count values above a bound or find an exact value." },
    { name: "Corner", text: "Start from the corner where moving means a clear choice." },
  ],
  patterns: [
    { name: "Monotone rows and columns", text: "Sorted order lets one step rule out a row or column." },
    { name: "Linear walk", text: "At most rows plus columns steps are taken." },
  ],
};
