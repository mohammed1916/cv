// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "BFS on grid",
  pattern: "Level order search",
  templateName: "problem1091-level-order-search",
  title: "Shortest path in binary matrix",
  similarProblems: [
    { number: 542, title: "01 Matrix", relation: 'similar_to', pattern: "breadth-first search on a grid" },
    { number: 994, title: "Rotting Oranges", relation: 'similar_to', pattern: "level-by-level expansion" },
  ],
  code: python,
  commonChanges: [
    { name: "Directions", text: "Use four directions instead of eight." },
    { name: "Blocked start", text: "Return minus one if the start or end is blocked." },
  ],
  patterns: [
    { name: "Queue by level", text: "Each level of BFS adds one to the distance." },
    { name: "Mark on push", text: "Mark cells visited when pushed." },
  ],
};
