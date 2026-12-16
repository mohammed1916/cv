// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Simulation",
  pattern: "Repeat and compare",
  templateName: "problem1041-repeat-and-compare",
  title: "Robot bounded in a circle",
  similarProblems: [
    { number: 657, title: "Robot Return to Origin", relation: 'similar_to', pattern: "follow moves and check the final position" },
    { number: 874, title: "Walking Robot Simulation", relation: 'similar_to', pattern: "simulate headings with direction vectors" },
  ],
  code: python,
  commonChanges: [
    { name: "Number of passes", text: "Four passes always suffice because the heading cycles with period four." },
    { name: "Obstacles", text: "With blocked cells, the same loop needs a visited check before each step." },
  ],
  patterns: [
    { name: "Direction table", text: "Store the four headings as vectors and turn by index arithmetic." },
    { name: "Cycle shortcut", text: "Return to origin or a changed heading after one pass means the path is bounded." },
  ],
};
