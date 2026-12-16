// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Grid BFS.
import { python } from './algorithm';

const SIMILAR = [
  { number: 542, title: "01 Matrix", relation: 'similar_to', pattern: "BFS on a grid" },
  { number: 994, title: "Rotting Oranges", relation: 'similar_to', pattern: "level by level spread" },
];

export const template = {
  category: "BFS",
  pattern: "Grid BFS",
  templateName: 'problem1926-main',
  title: "Nearest Exit from Entrance in Maze",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Target", text: "Border cell." },
    { name: "Moves", text: "Four directions." },
  ],
  patterns: [
    { name: "Layers", text: "Steps." },
    { name: "Wall check", text: "Skip walls." },
  ],
};
