// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Explore then BFS.
import { python } from './algorithm';

const SIMILAR = [
  { number: 489, title: "Robot Room Cleaner", relation: 'similar_to', pattern: "DFS with backtracking" },
  { number: 1810, title: "Minimum Path Cost in a Hidden Grid", relation: 'similar_to', pattern: "explore and compute" },
];

export const template = {
  category: "BFS",
  pattern: "Explore then BFS",
  templateName: 'problem1778-main',
  title: "Shortest Path in a Hidden Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Output", text: "Return the path." },
    { name: "Weights", text: "Dijkstra for weights." },
  ],
  patterns: [
    { name: "Backtrack", text: "Return after a move." },
    { name: "BFS", text: "Shortest steps." },
  ],
};
