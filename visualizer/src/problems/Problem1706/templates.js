// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Row by row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "grid walk" },
  { number: 289, title: "Game of Life", relation: 'similar_to', pattern: "grid simulation" },
];

export const template = {
  category: "Simulation",
  pattern: "Row by row",
  templateName: 'problem1706-main',
  title: "Where Will the Ball Fall",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Change the board meaning." },
    { name: "Result", text: "Return paths instead of exits." },
  ],
  patterns: [
    { name: "Row by row", text: "Move down one row per step." },
    { name: "Stuck check", text: "A wall or a V shape." },
  ],
};
