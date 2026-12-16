// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Move only through matching openings.
import { python } from './algorithm';

const SIMILAR = [
  { number: 200, title: "Number of Islands", relation: "similar_to", pattern: "search through a grid" },
  { number: 733, title: "Flood Fill", relation: "similar_to", pattern: "spread to valid neighbors" },
  { number: 994, title: "Rotting Oranges", relation: "similar_to", pattern: "search outward from a start" },
];

export const template = {
  category: "Grid Search",
  pattern: "Move only through matching openings",
  templateName: "move-only-through-matching-openings",
  title: "Check if There is a Valid Path in a Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Connection rule", text: "Change the allowed neighbors for each tile." },
    { name: "Search", text: "Use BFS or DFS with the same result." },
  ],
  patterns: [
    { name: "Mutual openings", text: "Both cells must open toward each other." },
    { name: "Visited set", text: "Never revisit a cell." },
  ],
};
