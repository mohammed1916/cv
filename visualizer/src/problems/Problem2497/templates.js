import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Graph",
  pattern: "Graph approach",
  templateName: "maximum-star-sum-of-a-graph",
  title: "Maximum Star Sum of a Graph",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum Star Sum of a Graph", text: "Each node is a star center: add its value plus the k largest positive neighbour values." }],
};
