// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1937, title: "Maximum Number of Points with Cost", relation: "similar_to", pattern: "dp across rows or columns with neighbour state" },
  { number: 931, title: "Minimum Falling Path Sum", relation: "similar_to", pattern: "dp that depends on neighbouring columns" },
];

export const template = {
  category: "Dynamic Programming",
  pattern: "Try every column height pattern",
  templateName: "column-height-pattern-search",
  title: "Maximum Score From Grid Operations",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Faster search", text: "Use dynamic programming over columns with the previous two heights instead of all patterns." },
    { name: "Score rule", text: "Change which cells count, such as neighbours that are painted on the left or right." },
    { name: "Edge columns", text: "The first and last columns have one neighbour only." },
  ],
  patterns: [
    { name: "Height per column", text: "A choice picks how many cells are painted in each column." },
    { name: "Neighbour score", text: "An unpainted cell counts when an adjacent column is painted at that row." },
    { name: "Best of all", text: "Keep the largest total over every height pattern." },
  ],
};
