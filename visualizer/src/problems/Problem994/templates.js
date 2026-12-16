// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Multi-source BFS",
  templateName: "problem994-multi-source-bfs",
  title: "Rotting Oranges",
  similarProblems: [
    { number: 286, title: "Walls and Gates", relation: 'similar_to', pattern: "multi-source BFS from many starts" },
    { number: 542, title: "01 Matrix", relation: 'similar_to', pattern: "distance from sources" },
    { number: 1091, title: "Shortest Path in Binary Matrix", relation: 'similar_to', pattern: "BFS on a grid" },
  ],
  code: python,
  commonChanges: [
    { name: "Starts", text: "Put every starting cell in the queue at minute zero." },
    { name: "Unreached cells", text: "If any fresh cell is left after the BFS, return -1." },
  ],
  patterns: [
    { name: "Level is time", text: "Each BFS layer is one minute." },
    { name: "Count fresh cells", text: "Stop when none are left." },
  ],
};
