// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "BFS on grids",
  pattern: "Multi-source BFS",
  templateName: "multi-source-bfs",
  title: "01 Matrix",
  similarProblems: [
    { number: 1765, title: "Map of Highest Peak", relation: 'similar_to', pattern: "multi-source bfs" },
    { number: 994, title: "Rotting Oranges", relation: 'similar_to', pattern: "multi-source bfs" },
    { number: 286, title: "Walls and Gates", relation: 'similar_to', pattern: "multi-source bfs" },
  ],
  code: python,
  commonChanges: [
    { name: "Targets", text: "Seed the queue with any set of target cells." },
    { name: "Alternative", text: "A two-pass dynamic programming sweep gives the same distance." },
  ],
  patterns: [
    { name: "Many sources", text: "Push all zeros first so rings of distance form." },
    { name: "Layer by layer", text: "Each BFS layer adds one to the distance." },
  ],
};
