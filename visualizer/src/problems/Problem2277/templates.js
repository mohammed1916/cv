import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Tree",
  pattern: "Tree approach",
  templateName: "closest-node-to-path-in-tree",
  title: "Closest Node to Path in Tree",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Closest Node to Path in Tree", text: "Trace the start-to-end path with BFS parents, then take the path vertex nearest to the query node." }],
};
