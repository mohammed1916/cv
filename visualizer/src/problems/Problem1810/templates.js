// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Explore then Dijkstra.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1778, title: "Shortest Path in a Hidden Grid", relation: 'similar_to', pattern: "explore then BFS" },
  { number: 489, title: "Robot Room Cleaner", relation: 'similar_to', pattern: "DFS exploration" },
];

export const template = {
  category: "Graph",
  pattern: "Explore then Dijkstra",
  templateName: 'problem1810-main',
  title: "Minimum Path Cost in a Hidden Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cost", text: "Weighted versus step counting." },
    { name: "Target", text: "Stop at the target." },
  ],
  patterns: [
    { name: "Discover then search", text: "Two phases." },
    { name: "Priority queue", text: "Lowest cost first." },
  ],
};
