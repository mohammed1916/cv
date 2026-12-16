// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Grid BFS.
import { python } from './algorithm';

const SIMILAR = [
  { number: 542, title: "01 Matrix", relation: 'similar_to', pattern: "multi source BFS" },
  { number: 1091, title: "Shortest Path in Binary Matrix", relation: 'similar_to', pattern: "BFS on a grid" },
];

export const template = {
  category: "BFS",
  pattern: "Grid BFS",
  templateName: 'problem1730-main',
  title: "Shortest Path to Get Food",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Target", text: "Stop at any food." },
    { name: "Obstacles", text: "Skip walls." },
  ],
  patterns: [
    { name: "Layers", text: "Steps equal layers." },
    { name: "Visited mark", text: "Avoid revisits." },
  ],
};
