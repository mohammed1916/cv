import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-time-to-visit-a-cell-in-a-grid",
  title: "Minimum Time to Visit a Cell In a Grid",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Time to Visit a Cell In a Grid", text: "Run Dijkstra on arrival times; when a cell opens too late, bounce between neighbours until the arrival parity matches the cell." }],
};
