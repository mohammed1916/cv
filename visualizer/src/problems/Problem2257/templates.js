// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Simulation",
  pattern: "Ray sweep from each guard",
  templateName: "count-unguarded-cells-in-the-grid",
  title: "Count Unguarded Cells in the Grid",
  similarProblems: [
    { number: 361, title: "Bomb Enemy", relation: "similar_to", pattern: "scan along a row or column until a wall blocks the line" },
    { number: 286, title: "Walls and Gates", relation: "similar_to", pattern: "spread from source cells across a grid with blocked cells" },
  ],
  code: python,
  commonChanges: [
    { name: "Diagonal guards", text: "Add the four diagonal directions to the sweep if guards also see diagonally." },
    { name: "Limited range", text: "Stop each sweep after a fixed distance instead of at a wall." },
  ],
  patterns: [
    { name: "Sweep four ways", text: "From each guard walk up, down, left and right, stopping at a wall or another guard." },
    { name: "Mark then count", text: "Mark guarded cells in a grid, then count cells that are neither guard, wall nor marked." },
  ],
};
