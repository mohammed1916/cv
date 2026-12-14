import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Graph",
  pattern: "Graph approach",
  templateName: "all-paths-from-source-to-target",
  title: "All Paths From Source to Target",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "All Paths From Source to Target", text: "Backtracking DFS over a DAG from node 0, recording the path whenever node n-1 is reached." }],
};
