// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// For each suffix of the instructions, count the moves made before the robot leaves the grid.
import { python } from './algorithm';

const SIMILAR = [
  { number: 657, title: "Robot Return to Origin", relation: 'similar_to', pattern: "simulate robot moves" },
  { number: 874, title: "Walking Robot Simulation", relation: 'similar_to', pattern: "simulate with boundaries" },
  { number: 1496, title: "Path Crossing", relation: 'similar_to', pattern: "track positions while moving" },
];

export const template = {
  category: "Simulation",
  pattern: "Run from each starting offset",
  templateName: "suffix-simulation",
  title: "Execution of All Suffix Instructions Staying in a Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Obstacles", text: "Stop on blocked cells as well as the border." },
    { name: "Reverse direction", text: "Walk the instruction string backwards." },
  ],
  patterns: [
    { name: "Restart per suffix", text: "Reset the position at every start index." },
    { name: "Bounds check", text: "Test each move against the grid before taking it." },
  ],
};
