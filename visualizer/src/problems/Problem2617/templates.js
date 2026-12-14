import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "minimum-number-of-visited-cells-in-a-grid",
  title: "Minimum Number of Visited Cells in a Grid",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Number of Visited Cells in a Grid", text: "Shortest-path DP on a grid: each cell's distance is one more than the best cell that can jump into it along its row or column." }],
};
