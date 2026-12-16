// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sorting",
  pattern: "Sort by distance",
  templateName: "problem1030-sort-by-distance",
  title: "Matrix Cells in Distance Order",
  similarProblems: [
    { number: 973, title: "K Closest Points to Origin", relation: 'similar_to', pattern: "sort by distance" },
    { number: 542, title: "01 Matrix", relation: 'similar_to', pattern: "distance from a source" },
  ],
  code: python,
  commonChanges: [
    { name: "Distance", text: "Use Manhattan distance from the centre." },
    { name: "Ring order", text: "BFS rings give the same order without sorting." },
  ],
  patterns: [
    { name: "List all cells", text: "Generate every cell with its distance." },
    { name: "Order by distance", text: "Sort by distance." },
  ],
};
