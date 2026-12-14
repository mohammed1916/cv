import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "General",
  pattern: "General approach",
  templateName: "count-unguarded-cells-in-the-grid",
  title: "Count Unguarded Cells in the Grid",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Count Unguarded Cells in the Grid", text: "Sweep out from every guard in four directions until a wall or another guard, marking the cells it sees as guarded." }],
};
