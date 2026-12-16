// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "BFS on grids",
  pattern: "Flood reveal",
  templateName: "flood-reveal",
  title: "Minesweeper",
  similarProblems: [
    { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "flood reveal" },
    { number: 733, title: "Flood Fill", relation: 'similar_to', pattern: "flood reveal" },
    { number: 130, title: "Surrounded Regions", relation: 'similar_to', pattern: "flood reveal" },
  ],
  code: python,
  commonChanges: [
    { name: "Spread rule", text: "Change when expansion stops." },
    { name: "Search style", text: "Use a queue or recursion for the reveal." },
  ],
  patterns: [
    { name: "Neighbor count", text: "Count the eight neighbors that are mines." },
    { name: "Stop at numbers", text: "Only cells with zero adjacent mines continue the spread." },
  ],
};
