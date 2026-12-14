import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Graph",
  pattern: "Graph approach",
  templateName: "find-the-closest-marked-node",
  title: "Find the Closest Marked Node",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find the Closest Marked Node", text: "Run Dijkstra from the start vertex and stop at the first marked vertex that settles; its distance is the closest marked cost." }],
};
